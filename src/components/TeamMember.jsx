import React from "react";

const TeamMember = ({ initials, name, role }) => (
  <div className="person">
    <div className="avatar" aria-label={name}>{initials}</div>
    <div><strong>{name}</strong> — {role}</div>
  </div>
);

export default TeamMember;
