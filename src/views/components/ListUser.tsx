import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store";
import { deleteUser } from "../../store/userListSlice";

const ListUser: React.FC = () => {
  const users = useSelector((state: RootState) => state.userList.users);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Danh sách người dùng</h2>
      <table border={1} cellPadding={8} style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.userName}</td>
              <td>{u.gender}</td>
              <td>{u.dateBirth}</td>
              <td>{u.address}</td>
              <td>
                <button onClick={() => alert("Chức năng sửa chưa làm")}>
                  Sửa
                </button>
                <button onClick={() => dispatch(deleteUser(u.id))}>
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListUser;
