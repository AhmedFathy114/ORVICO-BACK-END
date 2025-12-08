import mongoose from "mongoose";

const bookedDetailsSchema = new mongoose.Schema({
    workerId: { type: Number, required: true },
    workerUserName:{type:String, required: true},
    workerName: { type: String, required: true },
    workerPhone: { type: String, required: true },
    workerAddress: { type: String, required: true },
    startingPrice: { type: Number, required: true },
    comingdate: { type: String, required: true },
    notesToClient: { type: String, default: "" },
    acceptStatus: { type: Boolean, default: false },
    activeStatus: { type: Boolean, default: true },
    deletedStatus: { type: Boolean, default: false },
    bookingDate: { type: Date, default: Date.now }
});

const ServiceSchema = mongoose.Schema({
    serviceId:{ type: Number, required: true, unique: true },
    serviceTitle: { type: String, required: true, trim: true, unique: true },
    serviceDetails:{type: String, required: true, trim: true},
    serviceAbout: { type: String, trim: true },
    serviceImage: { type: String, required: true, trim: true, unique: true },
    puplishDate: { type:Date, default: Date.now },
    puplisherId: { type: Number, required: true, default: 1},
    puplisherName: { type: String, required: true, trim: true },
    clintPhone: { type: String, required: true , trim:true },
    clintAddress: { type: String, required: true, trim: true },
    serviceAddress: { type: String, required: true, trim: true },
    servicecity: { type: String, required: true, trim: true },
    typeOfPlace: { type: String, required: true, trim: true },
    categoryOfService: { type: String, required: true, trim: true },
    PreferredDate: { type:String, required: true },
    budget: { type: Number, required: true },

    // ⬇️ تعديل مهم جداً
    bookedDetails: { type: [bookedDetailsSchema], default: [] },

    acceptedOffer: { type: Object , default: null },
    doneStatus: { type: String, default: "Open", trim: true, enum: ["Open", "InProgress","Done"] },
    activeStatus: { type: Boolean, default: true },
    deletedStatus: { type: Boolean, default: false },

    donedetails: { type: Object, default: null },
    reviewsOfService: { type: Array, default: [] }
});

const Service = mongoose.model("Service", ServiceSchema);
export { Service };
