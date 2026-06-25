const UserProfile = ({ name, job_title }) => {
  // props:
  // destruct
  return (
    <>
      <h3>{name}</h3>
      <p>{job_title}</p>
    </>
  );
};

export default UserProfile;
