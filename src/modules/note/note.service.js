import { Note } from "../../DB/models/note.model.js";
import { User } from "../../DB/models/user.model.js";

export const createNote = async (body, params) => {
  if (!params) throw new Error("provide the id in the params");
  if (params._id) {
    const user = User.findById(params._id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }
  const { title, content } = body;
  if (!title && !content)
    throw new Error("provide title and content in the body", {
      cause: { status: 400 },
    });
  const newNote = new Note({ title, content, userId: params._id });
  await newNote.save();
  return { note: newNote };
};

export const updateNote = async (body, params) => {
  const { title, content, noteId } = body;
  if (!title && !content && !noteId)
    throw new Error("provide title and content and note id in the body ", {
      cause: { status: 400 },
    });
  const { _id } = params;
  if (_id) {
    const user = await User.findById(_id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }
  const newNote = await Note.findOneAndUpdate(
    { _id: noteId, userId: _id },
    { title, content },
    { returnDocument: "after" },
  );
  if (!newNote)
    throw new Error("could not find your note", { cause: { status: 404 } });
  return { note: newNote };
};

export const replaceNote = async (body, params) => {
  const { title, content, noteId } = body;
  const { _id } = params;
  if (!title && !content && !noteId)
    throw new Error("provide title and content and note id in the body ", {
      cause: { status: 400 },
    });
  if (_id) {
    const user = await User.findById(_id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }
  const newNote = await Note.findOneAndReplace(
    { _id: noteId, userId: _id },
    { title, content },
    { returnDocument: "after" },
  );
  if (!newNote)
    throw new Error("could not find your note", { cause: { status: 404 } });
  return { note: newNote };
};

export const updateTitleAllNotes = async (body, params) => {
  const { title } = body;
  if (!title)
    throw new Error("provide title and content and note id in the body ", {
      cause: { status: 400 },
    });
  const { _id } = params;
  if (_id) {
    const user = await User.findById(_id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }
  const result = await Note.updateMany(
    { userId: _id },
    { title },
    { runValidators: true },
  );
  if (result.modifiedCount == 0)
    throw new Error("could not update title", { cause: { status: 404 } });
  return result;
};

export const deleteNoteById = async (body, params) => {
  const { noteId } = body;
  const { _id } = params;
  if (!noteId)
    throw new Error("provide title and content and note id in the body ", {
      cause: { status: 400 },
    });
  if (_id) {
    const user = await User.findById(_id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }
  const deletedNote = await Note.findOneAndDelete(
    { _id: noteId, userId: _id },
    { returnDocument: "after" },
  );
  if (!deletedNote)
    throw new Error("could not delete note", { cause: { status: 400 } });
  return { deletedNote };
};
export const getSortedpaginatedNotes = async (params, query) => {
  const { _id } = params;
  let { limit, page } = query;
  if (!limit || !page) {
    ((limit = 3), (page = 1));
  }
  const skip = (page - 1) * limit;
  if (_id) {
    const user = await User.findById(_id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }
  const notes = await Note.find({ userId: _id })
    .sort({ createdAt: "desc" })
    .limit(limit)
    .skip(skip);
  return { notes };
};

export const getNoteById = async (body, params) => {
  const { noteId } = body;
  if (!noteId)
    throw new Error("provide note id in the body ", {
      cause: { status: 400 },
    });
  const { _id } = params;
  if (_id) {
    const user = await User.findById(_id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }
  const note = await Note.findOne({ _id: noteId, userId: _id });
  if (!note) throw new Error("no notes found", { cause: { status: 404 } });
  return { note };
};
export const getNoteByContent = async (params, query) => {
  const { content } = query;
  const { _id } = params;
  if (_id) {
    const user = await User.findById(_id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }

  const note = await Note.findOne({ content, userId: _id });

  if (!note) throw new Error("no notes found", { cause: { status: 404 } });
  return { note };
};
export const getNotesWithUserData = async (params) => {
  const { _id } = params;
  if (_id) {
    const user = await User.findById(_id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }
  const notes = await Note.find(
    { userId: _id },
    { title: 1, content: 1, createdAt: 1 },
  ).populate("userId", "email");

  return { notes };
};

export const deleteAllUserNotes=async(params)=>{
   const { _id } = params;
  if (_id) {
    const user = await User.findById(_id);
    if (!user) throw new Error("user not found", { cause: { status: 404 } });
  }
  const result=await Note.deleteMany({userId:_id});
  return {result}
}