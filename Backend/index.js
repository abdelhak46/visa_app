import express from 'express';
import cors from 'cors';
import { pool } from './bd.js'; // Make sure this matches your actual file name

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test database connection
const testConnection = async () => {
  try {
    const client = await pool.connect();
    console.log("✓ Database connected successfully");
    client.release();
  } catch (err) {
    console.error("✗ Error connecting to database:", err);
  }
};

testConnection();

// Submit visa application
app.post('/api/visa-application', async (req, res) => {
  let client;
  
  try {
    // Validate request body
    const { formData } = req.body;
    if (!formData) {
      return res.status(400).json({ error: "Form data is required" });
    }

    // Validate required fields
    const requiredFields = ['fullName', 'dateOfBirth', 'presentNationality', 'sex', 'homeAddress', 'homeTelephone', 'purposeOfTravel', 'passportNo', 'passportExpiry', 'dateOfDeparture', 'destination', 'durationOfStay'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        error: "Missing required fields", 
        missingFields 
      });
    }

    // Get database client
    client = await pool.connect();

    try {
      await client.query('BEGIN');

      const insertApp = `
        INSERT INTO visa_applications (
          full_name, mother_name, date_of_birth, place_of_birth,
          previous_nationality, present_nationality, sex, 
          mahram_name, mahram_relationship, marital_status,
          sect, religion, qualification, profession, 
          home_address, home_telephone, business_address, business_telephone,
          purpose_of_travel, place_of_issue,
          date_of_issue_kingdom, passport_no, passport_expiry, duration_of_stay,
          date_of_arrival, date_of_departure, mode_of_payment,
          ticket_no, carrier_name, destination, company_name,
          signature, declaration_date
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 
          $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, 
          $23, $24, $25, $26, $27, $28, $29, $30, $31, $32, $33
        )
        RETURNING id
      `;

      const applicationResult = await client.query(insertApp, [
        formData.fullName,
        formData.motherName || null,
        formData.dateOfBirth,
        formData.placeOfBirth || null,
        formData.previousNationality || null,
        formData.presentNationality,
        formData.sex,
        formData.mahramName || null,
        formData.mahramRelationship || null,
        formData.maritalStatus || null,
        formData.sect || null,
        formData.religion || null,
        formData.qualification || null,
        formData.profession || null,
        formData.homeAddress,
        formData.homeTelephone,
        formData.businessAddress || null,
        formData.businessTelephone || null,
        formData.purposeOfTravel,
        formData.placeOfIssue || null,
        formData.dateOfIssueKingdom || null,
        formData.passportNo,
        formData.passportExpiry,
        formData.durationOfStay,
        formData.dateOfArrival || null,
        formData.dateOfDeparture,
        formData.modeOfPayment || null,
        formData.ticketNo || null,
        formData.carrierName || null,
        formData.destination,
        formData.companyName || null,
        formData.signature || null,
        formData.date || new Date().toISOString().split('T')[0]
      ]);

      const applicationId = applicationResult.rows[0].id;

      // Insert dependents
      if (formData.dependents?.length > 0) {
        const insertDep = `
          INSERT INTO visa_dependents (
            application_id, full_name, relationship, date_of_birth, sex
          ) VALUES ($1, $2, $3, $4, $5)
        `;

        for (const dep of formData.dependents) {
          if (dep.fullName && dep.relationship) {
            await client.query(insertDep, [
              applicationId,
              dep.fullName,
              dep.relationship,
              dep.dateOfBirth || null,
              dep.sex || 'male'
            ]);
          }
        }
      }

      await client.query('COMMIT');

      res.status(201).json({
        success: true,
        message: "Application submitted successfully",
        applicationId
      });

    } catch (err) {
      await client.query('ROLLBACK');
      throw err; // Re-throw to outer catch
    }

  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ 
      success: false,
      error: "Failed to submit application",
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  } finally {
    if (client) {
      client.release();
    }
  }
});

// Get all visa applications (optional - for admin dashboard)
app.get('/', (req, res) => {
  res.send('API is running');
});
app.get('/api/visa-applications', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        id, full_name, date_of_birth, present_nationality, 
        purpose_of_travel, passport_no, date_of_departure,
        created_at
      FROM visa_applications 
      ORDER BY created_at DESC
      LIMIT 100
    `);
    
    res.json({
      success: true,
      applications: result.rows
    });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ 
      success: false,
      error: "Failed to fetch applications" 
    });
  }
});

// Get single application with dependents (optional)
app.get('/api/visa-application/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get application
    const appResult = await pool.query(
      'SELECT * FROM visa_applications WHERE id = $1',
      [id]
    );
    
    if (appResult.rows.length === 0) {
      return res.status(404).json({ 
        success: false,
        error: "Application not found" 
      });
    }
    
    // Get dependents
    const depsResult = await pool.query(
      'SELECT * FROM visa_dependents WHERE application_id = $1',
      [id]
    );
    
    res.json({
      success: true,
      application: {
        ...appResult.rows[0],
        dependents: depsResult.rows
      }
    });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ 
      success: false,
      error: "Failed to fetch application" 
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});