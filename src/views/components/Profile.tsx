import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const Profile: React.FC = () => {
  // Lấy dữ liệu user từ store
  const user = useSelector((state: RootState) => state.user);

  return (
    <div style={{ margin: '20px auto', maxWidth: 400, fontFamily: 'Arial, sans-serif' }}>
      <h2>Thông tin cá nhân</h2>
      <p><b>Id:</b> {user.id}</p>
      <p><b>Họ và tên:</b> {user.userName}</p>
      <p><b>Giới tính:</b> {user.gender}</p>
      <p><b>Ngày sinh:</b> {user.dateBirth}</p>
      <p><b>Địa chỉ:</b> {user.address}</p>
    </div>
  );
};

export default Profile;
