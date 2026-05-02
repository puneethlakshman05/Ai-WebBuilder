export const User = {
  id: "",
  email: "",
  fullName: undefined,
  imageUrl: undefined,
  name: undefined,
  image: undefined,
};

export const Message = {
  id: "",
  role: null,
  content: "",
  timestamp: "",
};

export const Version = {
  id: "",
  timestamp: "",
  code: "",
};

export const Project = {
  id: "",
  name: "",
  initial_prompt: "",
  current_code: "",
  createdAt: "",
  updatedAt: "",
  userId: "",
  user: undefined,
  isPublished: undefined,
  versionId: undefined,
  conversation: [],
  versions: [],
  current_version_index: "",
};
