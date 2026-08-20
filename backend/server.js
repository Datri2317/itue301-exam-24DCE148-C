const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const Patient = require("./models/Patient");
const Doctor = require("./models/Doctor");
const Appointment = require("./models/Appointment");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const requestLogger = (req, res, next) => {
  console.log(
    `[${req.method}] ${req.path} [${new Date().toISOString()}]`
  );

  next();
};

app.use(requestLogger);

const doctors = [
  {
    id: "1",
    name: "Dr. Rajesh Mehta",
    email: "rajesh@medcareplus.com",
    specialisation: "Cardiologist",
    available: true
  },
  {
    id: "2",
    name: "Dr. Priya Shah",
    email: "priya@medcareplus.com",
    specialisation: "Dermatologist",
    available: true
  },
  {
    id: "3",
    name: "Dr. Amit Patel",
    email: "amit@medcareplus.com",
    specialisation: "Neurologist",
    available: false
  },
  {
    id: "4",
    name: "Dr. Neha Desai",
    email: "neha@medcareplus.com",
    specialisation: "Pediatrician",
    available: true
  }
];

let appointments = [
  {
    id: "1",
    patientName: "Rahul Patel",
    doctorName: "Dr. Rajesh Mehta",
    date: "2026-08-25",
    timeSlot: "10:00 AM - 10:30 AM",
    status: "confirmed",
    reason: "Regular checkup"
  }
];

app.get("/api/v1/doctors", (req, res) => {
  res.status(200).json(doctors);
});

app.get("/api/v1/appointments", (req, res) => {
  res.status(200).json(appointments);
});

app.post("/api/v1/appointments", (req, res, next) => {
  try {
    const {
      patientName,
      doctorName,
      date,
      timeSlot,
      status,
      reason
    } = req.body;

    if (!patientName || !doctorName || !date || !timeSlot) {
      const error = new Error(
        "patientName, doctorName, date and timeSlot are required"
      );

      error.statusCode = 400;

      throw error;
    }

    const newAppointment = {
      id: String(appointments.length + 1),
      patientName,
      doctorName,
      date,
      timeSlot,
      status: status || "pending",
      reason: reason || ""
    };

    appointments.push(newAppointment);

    res.status(201).json({
      message: "Appointment created successfully",
      appointment: newAppointment
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/v1/mongodb/patients", async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);

    res.status(201).json({
      message: "Patient created successfully",
      patient
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/v1/mongodb/doctors", async (req, res, next) => {
  try {
    const doctor = await Doctor.create(req.body);

    res.status(201).json({
      message: "Doctor created successfully",
      doctor
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/v1/mongodb/appointments", async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);

    res.status(201).json({
      message: "MongoDB appointment created successfully",
      appointment
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/v1/mongodb/appointments", async (req, res, next) => {
  try {
    const result = await Appointment.find()
      .populate("patientId")
      .populate("doctorId");

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

const errorHandler = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map(
      (item) => item.message
    );

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors
    });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "A unique field already exists"
    });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.statusCode
      ? err.message
      : "Internal server error"
  });
};

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed");
    process.exit(1);
  }
};

startServer();