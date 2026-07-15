import Team from "../models/Team.js";

// GET Team
export const getTeam = async (req, res) => {
  try {
    let team = await Team.findOne();

    if (!team) {
      team = await Team.create({
        description: "",
        members: [],
      });
    }

    res.status(200).json({
      success: true,
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE DESCRIPTION
export const updateDescription = async (req, res) => {
  try {
    const { description } = req.body;

    let team = await Team.findOne();

    if (!team) {
      team = await Team.create({
        description,
        members: [],
      });
    } else {
      team.description = description;
      await team.save();
    }

    res.status(200).json({
      success: true,
      message: "Description updated successfully.",
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADD MEMBER
export const addMember = async (req, res) => {
  try {
    const { name, designation } = req.body;

    let team = await Team.findOne();

    if (!team) {
      team = await Team.create({
        description: "",
        members: [],
      });
    }

    team.members.push({
      name,
      designation,
      image: req.file ? `/uploads/team/${req.file.filename}` : "",
    });

    await team.save();

    res.status(201).json({
      success: true,
      message: "Member added successfully.",
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE MEMBER
export const updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, designation } = req.body;

    const team = await Team.findOne();

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found.",
      });
    }

    const member = team.members.id(id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found.",
      });
    }

    member.name = name;
    member.designation = designation;

    if (req.file) {
      member.image = `/uploads/team/${req.file.filename}`;
    }

    await team.save();

    res.status(200).json({
      success: true,
      message: "Member updated successfully.",
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE MEMBER
export const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;

    const team = await Team.findOne();

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found.",
      });
    }

    team.members.pull(id);

    await team.save();

    res.status(200).json({
      success: true,
      message: "Member deleted successfully.",
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};