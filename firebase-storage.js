/**
 * Firebase Storage Module
 * Replaces localStorage with Firestore for persistent, cloud-based storage
 * Data is synced across all devices and accessible from anywhere
 */

const FirebaseStorage = {
  /**
   * Get all exams from Firestore
   * @returns {Promise<Array>} Array of exam objects
   */
  async getExams() {
    try {
      const snapshot = await db.collection('exams').orderBy('createdAt', 'desc').get();
      const exams = [];
      snapshot.forEach(doc => {
        exams.push({ id: doc.id, ...doc.data() });
      });
      return exams;
    } catch (error) {
      console.error('Error getting exams:', error);
      return [];
    }
  },

  /**
   * Get a single exam by ID
   * @param {string} examId - The exam ID
   * @returns {Promise<Object|null>} Exam object or null if not found
   */
  async getExam(examId) {
    try {
      const doc = await db.collection('exams').doc(examId).get();
      if (doc.exists) {
        return { id: doc.id, ...doc.data() };
      }
      return null;
    } catch (error) {
      console.error('Error getting exam:', error);
      return null;
    }
  },

  /**
   * Create a new exam
   * @param {Object} examData - Exam data (name, etc.)
   * @returns {Promise<string>} The new exam ID
   */
  async createExam(examData) {
    try {
      const exam = {
        name: examData.name,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        prelims: {
          published: false,
          csat1: { score: 0, total: 100 },
          csat2: { score: 0, total: 100, qualifying: 33 }
        },
        // Mains and Interview are null initially - added only after prelims is published
        mains: null,
        interview: null
      };

      const docRef = await db.collection('exams').add(exam);
      console.log('✅ Exam created:', docRef.id);
      return docRef.id;
    } catch (error) {
      console.error('Error creating exam:', error);
      throw error;
    }
  },

  /**
   * Update prelims data
   * @param {string} examId - The exam ID
   * @param {Object} prelimsData - Prelims scores
   * @returns {Promise<void>}
   */
  async updatePrelims(examId, prelimsData) {
    try {
      await db.collection('exams').doc(examId).update({
        'prelims.csat1': prelimsData.csat1,
        'prelims.csat2': prelimsData.csat2
      });
      console.log('✅ Prelims updated');
    } catch (error) {
      console.error('Error updating prelims:', error);
      throw error;
    }
  },

  /**
   * Publish prelims result
   * @param {string} examId - The exam ID
   * @returns {Promise<void>}
   */
  async publishPrelims(examId) {
    try {
      // Get exam to check if qualified
      const exam = await this.getExam(examId);
      const isQualified = this.isPrelimQualified(exam);
      
      // If not qualified, set mains and interview to zeros
      if (!isQualified) {
        await db.collection('exams').doc(examId).update({
          'prelims.published': true,
          mains: {
            published: false,
            cutoff: 875, // 50% of 1750
            papers: [
              { name: 'Paper A - Indian Language (Qualifying)', score: 0, total: 300, qualifying: 75, isQualifying: true },
              { name: 'Paper B - English (Qualifying)', score: 0, total: 300, qualifying: 75, isQualifying: true },
              { name: 'Paper I - Essay', score: 0, total: 250, qualifying: 0, isQualifying: false },
              { name: 'Paper II - GS I (History, Society, Geography)', score: 0, total: 250, qualifying: 0, isQualifying: false },
              { name: 'Paper III - GS II (Polity, Governance, IR)', score: 0, total: 250, qualifying: 0, isQualifying: false },
              { name: 'Paper IV - GS III (Economy, Science, Security)', score: 0, total: 250, qualifying: 0, isQualifying: false },
              { name: 'Paper V - GS IV (Ethics, Integrity, Aptitude)', score: 0, total: 250, qualifying: 0, isQualifying: false },
              { name: 'Paper VI - Philosophy Paper I', score: 0, total: 250, qualifying: 0, isQualifying: false },
              { name: 'Paper VII - Philosophy Paper II', score: 0, total: 250, qualifying: 0, isQualifying: false }
            ]
          },
          interview: {
            published: false,
            score: 0,
            total: 275
          }
        });
      } else {
        await db.collection('exams').doc(examId).update({
          'prelims.published': true
        });
      }
      
      console.log('✅ Prelims published');
    } catch (error) {
      console.error('Error publishing prelims:', error);
      throw error;
    }
  },

  /**
   * Update mains data
   * @param {string} examId - The exam ID
   * @param {Object} mainsData - Mains papers scores and cutoff
   * @returns {Promise<void>}
   */
  async updateMains(examId, mainsData) {
    try {
      // Create the full mains structure
      const mainsStructure = {
        published: false,
        cutoff: mainsData.cutoff || 875, // Default 50% of 1750 merit marks
        papers: mainsData.papers
      };
      
      await db.collection('exams').doc(examId).update({
        mains: mainsStructure
      });
      console.log('✅ Mains updated');
    } catch (error) {
      console.error('Error updating mains:', error);
      throw error;
    }
  },

  /**
   * Publish mains result
   * @param {string} examId - The exam ID
   * @returns {Promise<void>}
   */
  async publishMains(examId) {
    try {
      // Get exam to check if qualified
      const exam = await this.getExam(examId);
      const isQualified = this.isMainsQualified(exam);
      
      // If not qualified, set interview to zero
      if (!isQualified) {
        await db.collection('exams').doc(examId).update({
          'mains.published': true,
          interview: {
            published: false,
            score: 0,
            total: 275
          }
        });
      } else {
        await db.collection('exams').doc(examId).update({
          'mains.published': true
        });
      }
      
      console.log('✅ Mains published');
    } catch (error) {
      console.error('Error publishing mains:', error);
      throw error;
    }
  },

  /**
   * Update interview data
   * @param {string} examId - The exam ID
   * @param {Object} interviewData - Interview score
   * @returns {Promise<void>}
   */
  async updateInterview(examId, interviewData) {
    try {
      // Create the full interview structure
      const interviewStructure = {
        published: false,
        score: interviewData.score,
        total: 275
      };
      
      await db.collection('exams').doc(examId).update({
        interview: interviewStructure
      });
      console.log('✅ Interview updated');
    } catch (error) {
      console.error('Error updating interview:', error);
      throw error;
    }
  },

  /**
   * Publish interview/final result
   * @param {string} examId - The exam ID
   * @returns {Promise<void>}
   */
  async publishInterview(examId) {
    try {
      await db.collection('exams').doc(examId).update({
        'interview.published': true
      });
      console.log('✅ Interview published');
    } catch (error) {
      console.error('Error publishing interview:', error);
      throw error;
    }
  },

  /**
   * Delete an exam
   * @param {string} examId - The exam ID
   * @returns {Promise<void>}
   */
  async deleteExam(examId) {
    try {
      await db.collection('exams').doc(examId).delete();
      console.log('✅ Exam deleted');
    } catch (error) {
      console.error('Error deleting exam:', error);
      throw error;
    }
  },

  /**
   * Check if prelims is qualified
   */
  isPrelimQualified(exam) {
    const csat1 = exam.prelims.csat1;
    const csat2 = exam.prelims.csat2;
    
    // CSAT 2 must have at least 33%
    const csat2Percentage = (csat2.score / csat2.total) * 100;
    
    return csat2Percentage >= csat2.qualifying;
  },

  /**
   * Check if mains is qualified
   */
  isMainsQualified(exam) {
    if (!exam.mains || !exam.mains.papers) return false;
    
    // Check both qualifying papers (25% minimum)
    const paper1 = exam.mains.papers[0]; // Indian Language
    const paper2 = exam.mains.papers[1]; // English
    
    const paper1Percentage = (paper1.score / paper1.total) * 100;
    const paper2Percentage = (paper2.score / paper2.total) * 100;
    
    const paper1Qualified = paper1Percentage >= 25;
    const paper2Qualified = paper2Percentage >= 25;
    
    // Check merit total against cutoff
    const meritTotal = this.getMainsMeritTotal(exam);
    const cutoff = exam.mains.cutoff || 875; // Default 50% of 1750
    const cutoffPassed = meritTotal >= cutoff;
    
    return paper1Qualified && paper2Qualified && cutoffPassed;
  },

  /**
   * Calculate mains merit total (excluding qualifying papers)
   */
  getMainsMeritTotal(exam) {
    let total = 0;
    // Skip first 2 papers (qualifying), sum the rest
    for (let i = 2; i < exam.mains.papers.length; i++) {
      total += exam.mains.papers[i].score;
    }
    return total;
  },

  /**
   * Calculate final total and rank
   */
  getFinalResult(exam) {
    const mainsMerit = this.getMainsMeritTotal(exam);
    const interview = exam.interview.score;
    const grandTotal = mainsMerit + interview;
    
    let rank = null;
    let status = 'Not Qualified';
    let passed = false;
    
    if (grandTotal >= 1000) {
      if (grandTotal >= 1080) {
        rank = 1;
      } else {
        // Linear distribution between 1000 and 1080
        // 1000 = Rank 100, 1080 = Rank 1
        rank = Math.round(100 - ((grandTotal - 1000) / 80) * 99);
      }
      status = 'Qualified';
      passed = true;
    }
    
    return {
      mainsMerit,
      interview,
      grandTotal,
      rank,
      status,
      passed
    };
  },

  /**
   * Migrate data from localStorage to Firebase (one-time helper)
   */
  async migrateFromLocalStorage() {
    try {
      const localData = localStorage.getItem('upscExams');
      if (!localData) {
        console.log('ℹ️ No localStorage data to migrate');
        return;
      }

      const exams = JSON.parse(localData);
      console.log(`📦 Found ${exams.length} exams in localStorage`);

      for (const exam of exams) {
        // Add createdAt if missing
        if (!exam.createdAt) {
          exam.createdAt = firebase.firestore.Timestamp.now();
        }
        
        // Add to Firestore
        await db.collection('exams').add(exam);
        console.log(`✅ Migrated: ${exam.name}`);
      }

      console.log('🎉 Migration complete!');
      console.log('💡 You can now clear localStorage if you want');
    } catch (error) {
      console.error('❌ Migration error:', error);
      throw error;
    }
  }
};

console.log('✅ Firebase Storage module loaded');
