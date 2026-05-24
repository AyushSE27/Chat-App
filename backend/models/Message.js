const mongoose =
  require("mongoose");

const messageSchema =
  new mongoose.Schema(
    {
      senderId: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",
      },

      receiverId: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",
      },

      text: {
        type: String,
      },

      media: {
        type: String,
        default: "",
      },

      mediaType: {
        type: String,
        default: "",
      },

      status: {
  type: String,
  enum: [
    "sent",
    "delivered",
    "read",
  ],
  default: "sent",
},


    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Message",
    messageSchema
  );