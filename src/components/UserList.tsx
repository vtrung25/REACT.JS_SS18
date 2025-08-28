import{ useMemo } from "react";

function UserList() {
  const users = [
    { id: 1, name: "Trung", age: 20 },
    { id: 2, name: "Thành", age: 22 },
    { id: 3, name: "Sơn", age: 16 },
    { id: 4, name: "Đức Anh", age: 15 },
  ];
  const filterUsers = useMemo(() => {
    return users.filter((user) => user.age > 18);
  }, [users]);

  return (
    <div>
      <h3>Danh sách người dùng trên 18 tuổi</h3>
      <ul>
        {filterUsers.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age} tuổi
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;