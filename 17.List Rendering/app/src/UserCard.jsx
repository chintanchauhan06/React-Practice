
const UserCard = ({userDetails}) => {
  return (
    <div>
      <h1>{userDetails.name}</h1>
      <h1>{userDetails.id}</h1>
    </div>
  )
}

export default UserCard
