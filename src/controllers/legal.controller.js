const mongoose = require("mongoose");
const legalModel = require('../models/legal.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');



const legalRegister = async (req, res) => {
  try {

    let { appNo, custName, bankName, address, type, status, createdBy } = req.body;
    if (!appNo) {
      return res.status(400).send({ status: 0, message: "please enter appNo" })
    }
    if (!custName) {
      return res.status(400).send({ status: 0, message: "please enter custName" })
    }
    if (!bankName) {
      return res.status(400).send({ status: 0, message: "please enter bankName" })
    }
    if (!address) {
      return res.status(400).send({ status: 0, message: "please enter address" })
    }
    let obj = {
      appNo,
      custName,
      bankName,
      address,
      type,
      status,
      createdBy: req.user.id,

    }
    const create = await legalModel.create(obj);
    if (create) {
      return res.status(201).send({ message: "Legal Create SuccessFully", data: create })
    } else {
      return res.status(400).send({ error: "Failed to create Legal" })
    }
  } catch (error) {
    return res.status(500).send({ error: error.message || "Internal Server Error" });
  }

}


// const legalList = async (req, res) => {
//   try {
//     // ---------------- 1️⃣ Date filter ----------------
//     const start = req.query.start ? new Date(req.query.start) : new Date("1970-01-01");
//     let end = req.query.end ? new Date(req.query.end) : new Date();
//     if (req.query.end) end.setDate(end.getDate() + 1); // include full end day

//     // ---------------- 2️⃣ Pagination ----------------
//     const limit = Math.max(1, parseInt(req.query.limit) || 10);
//     const page = Math.max(1, parseInt(req.query.page) || 1);
//     const skip = (page - 1) * limit;

//     // ---------------- 3️⃣ Sorting ----------------
//     const allowedSortFields = ["createdAt", "custName", "appNo", "bankName", "status"];
//     const sortBy = allowedSortFields.includes(req.query.sortBy) ? req.query.sortBy : "createdAt";
//     const sortOrder = parseInt(req.query.sortOrder) === 1 ? 1 : -1; // default: newest first
//     const sortStage = { [sortBy]: sortOrder };

//     // ---------------- 4️⃣ Filters ----------------
    
//     const search = req.query.search ? String(req.query.search).trim() : "";
//     const statusFilter = req.query.status ? String(req.query.status).trim() : "";
//     const createdBy = req.query.createdBy ? req.query.createdBy : null;

//     // ---------------- 5️⃣ Base Match ----------------
//     const baseMatch = {
//       isDeleted: false,
//       createdAt: { $gte: start, $lte: end },
//     };
//     if (statusFilter) baseMatch.status = statusFilter;
//     if (createdBy) baseMatch.createdBy = new mongoose.Types.ObjectId(createdBy);

//     // ---------------- 6️⃣ Aggregation Pipeline ----------------
//     const pipeline = [
//       { $match: baseMatch },

//       // Lookup user
//       {
//         $lookup: {
//           from: "users",
//           localField: "createdBy",
//           foreignField: "_id",
//           as: "createdBy",
//         },
//       },
//       { $unwind: { path: "$createdBy", preserveNullAndEmptyArrays: true } },

//       // Add searchable string fields (for regex)
//       {
//         $addFields: {
//           custNameStr: { $ifNull: ["$custName", ""] },
//           appNoStr: { $ifNull: ["$appNo", ""] },
//           bankNameStr: { $ifNull: ["$bankName", ""] },
//           statusStr: { $ifNull: ["$status", ""] },
//           createdByNameStr: { $ifNull: ["$createdBy.firstName", ""] },
//           createdByEmailStr: { $ifNull: ["$createdBy.email", ""] },
//         },
//       },
//     ];

//     // ---------------- 7️⃣ Search Stage ----------------
//     if (search) {
//       pipeline.push({
//         $match: {
//           $or: [
//             { custNameStr: { $regex: search, $options: "i" } },
//             { appNoStr: { $regex: search, $options: "i" } },
//             { bankNameStr: { $regex: search, $options: "i" } },
//             { statusStr: { $regex: search, $options: "i" } },
//             { createdByNameStr: { $regex: search, $options: "i" } },
//             { createdByEmailStr: { $regex: search, $options: "i" } },
//           ],
//         },
//       });
//     }
// console.log("Search Query:", req.query.search);
//     // ---------------- 8️⃣ Facet (total count + data) ----------------
//     pipeline.push({
//       $facet: {
//         metadata: [{ $count: "total" }],
//         data: [
//           { $sort: sortStage },
//           { $skip: skip },
//           { $limit: limit },
//           {
//             $project: {
//               custName: 1,
//               appNo: 1,
//               bankName: 1,
//               address: 1,
//               type: 1,
//               status: 1,
//               createdAt: 1,
//               "createdBy.firstName": 1,
//               "createdBy.email": 1,
//             },
//           },
//         ],
//       },
//     });

//     // ---------------- 9️⃣ Execute aggregation ----------------
//     const aggResult = await legalModel.aggregate(pipeline);

//     const metadata = aggResult[0]?.metadata?.[0] || { total: 0 };
//     const total = metadata.total || 0;
//     const result = aggResult[0]?.data || [];
//     const totalPages = Math.ceil(total / limit) || 0;

//     // ---------------- ✅ Response ----------------
//     return res.status(200).json({
//       status: 1,
//       message: "Legal List fetched successfully",
//       data: {
//         totalResults: total,
//         totalPages,
//         page,
//         limit,
//         result,
//       },
//     });
//   } catch (error) {
//     console.error("legalList error:", error);
//     return res.status(500).json({
//       status: 0,
//       message: "Server error",
//       data: null,
//     });
//   }
// };

const legalList = async (req, res) => {
  try {
    // ---------------- 1️⃣ Date filter ----------------
    const start = req.body.start ? new Date(req.body.start) : new Date("1970-01-01");
    let end = req.body.end ? new Date(req.body.end) : new Date();
    if (req.body.end) end.setDate(end.getDate() + 1); // include full end day

    // ---------------- 2️⃣ Pagination ----------------
    const limit = Math.max(1, parseInt(req.body.limit) || 10);
    const page = Math.max(1, parseInt(req.body.page) || 1);
    const skip = (page - 1) * limit;

    // ---------------- 3️⃣ Sorting ----------------
    const allowedSortFields = ["createdAt", "custName", "appNo", "bankName", "status"];
    const sortBy = allowedSortFields.includes(req.body.sortBy) ? req.body.sortBy : "createdAt";
    const sortOrder = parseInt(req.body.sortOrder) === 1 ? 1 : -1; // default: newest first
    const sortStage = { [sortBy]: sortOrder };

    // ---------------- 4️⃣ Filters ----------------
    
    const search = req.body.search ? String(req.body.search).trim() : "";
    const statusFilter = req.body.status ? String(req.body.status).trim() : "";
    const createdBy = req.body.createdBy ? req.body.createdBy : null;

    // ---------------- 5️⃣ Base Match ----------------
    const baseMatch = {
      isDeleted: false,
      createdAt: { $gte: start, $lte: end },
    };
    if (statusFilter) baseMatch.status = statusFilter;
    if (createdBy) baseMatch.createdBy = new mongoose.Types.ObjectId(createdBy);

    // ---------------- 6️⃣ Aggregation Pipeline ----------------
    const pipeline = [
      { $match: baseMatch },

      // Lookup user
      {
        $lookup: {
          from: "users",
          localField: "createdBy",
          foreignField: "_id",
          as: "createdBy",
        },
      },
      { $unwind: { path: "$createdBy", preserveNullAndEmptyArrays: true } },

      // Add searchable string fields (for regex)
      {
        $addFields: {
          custNameStr: { $ifNull: ["$custName", ""] },
          appNoStr: { $ifNull: ["$appNo", ""] },
          bankNameStr: { $ifNull: ["$bankName", ""] },
          statusStr: { $ifNull: ["$status", ""] },
          createdByNameStr: { $ifNull: ["$createdBy.firstName", ""] },
          createdByEmailStr: { $ifNull: ["$createdBy.email", ""] },
        },
      },
    ];

    // ---------------- 7️⃣ Search Stage ----------------
    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { custNameStr: { $regex: search, $options: "i" } },
            { appNoStr: { $regex: search, $options: "i" } },
            { bankNameStr: { $regex: search, $options: "i" } },
            { statusStr: { $regex: search, $options: "i" } },
            { createdByNameStr: { $regex: search, $options: "i" } },
            { createdByEmailStr: { $regex: search, $options: "i" } },
          ],
        },
      });
    }
console.log("Search Query:", req.body.search);
    // ---------------- 8️⃣ Facet (total count + data) ----------------
    pipeline.push({
      $facet: {
        metadata: [{ $count: "total" }],
        data: [
          { $sort: sortStage },
          { $skip: skip },
          { $limit: limit },
          {
            $project: {
              custName: 1,
              appNo: 1,
              bankName: 1,
              address: 1,
              type: 1,
              status: 1,
              createdAt: 1,
              "createdBy.firstName": 1,
              "createdBy.email": 1,
            },
          },
        ],
      },
    });

    // ---------------- 9️⃣ Execute aggregation ----------------
    const aggResult = await legalModel.aggregate(pipeline);

    const metadata = aggResult[0]?.metadata?.[0] || { total: 0 };
    const total = metadata.total || 0;
    const result = aggResult[0]?.data || [];
    const totalPages = Math.ceil(total / limit) || 0;

    // ---------------- ✅ Response ----------------
    return res.status(200).json({
      status: 1,
      message: "Legal List fetched successfully",
      data: {
        totalResults: total,
        totalPages,
        page,
        limit,
        result,
      },
    });
  } catch (error) {
    console.error("legalList error:", error);
    return res.status(500).json({
      status: 0,
      message: "Server error",
      data: null,
    });
  }
};
const legalUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const update = await legalModel.findByIdAndUpdate(id, req.body, { new: true });

    if (update) {
      return res.status(201).send({ message: "legal update successfully", data: update });
    } else {
      return res.status(404).send({ error: "legal not found" })
    }

  } catch (error) {
    return res.status(505).send({ error: error.message || "Internal server error" })
  }
}
const legalDelete = async (req, res) => {
  try {
    const { id } = req.params
    const legalID = await legalModel.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() },
      { new: true });
    if (legalID) {
      return res.status(201).send({ message: "Legal record deleted successfully" });
    } else {
      return res.status(404).send({ error: "legal not found" });
    }

  } catch (error) {
    return res.status(500).send({ error: error.message || "internal server error" });
  }
}


module.exports = {
  legalRegister,
  legalList,
  legalDelete,
  legalUpdate
}
