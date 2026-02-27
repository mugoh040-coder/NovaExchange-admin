import React from 'react';
import './globals.css';

const AdminPanel: React.FC = () => {
	return (
		<div className="admin-panel nova-admin-bg">
			<div className="admin-panel-shell">
				<div className="admin-card">
					<h2>💸 Withdraw so'rovlari</h2>
					<table className="admin-table">
						<thead>
							<tr>
								<th>Foydalanuvchi</th>
								<th>Summasi</th>
								<th>Hamyon</th>
								<th>Sana</th>
								<th>Status</th>
								<th>Amal</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td>demo</td>
								<td>$100</td>
								<td>0x123...</td>
								<td>2026-02-25</td>
								<td><span className="admin-status admin-status-pending">pending</span></td>
								<td>
									<button className="btn-primary" style={{ fontSize: 12, marginRight: 4 }}>Tasdiqlash</button>
									<button className="btn-danger" style={{ fontSize: 12 }}>Rad etish</button>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<div className="admin-card">
					<h2>📝 Vazifalar (tasks)</h2>
					<div className="admin-task-form">
						<input className="input-field" name="title" placeholder="Sarlavha" />
						<textarea className="input-field" name="description" placeholder="Tavsif" rows={2} />
						<input className="input-field" name="reward" placeholder="Mukofot (USDT)" />
						<input className="input-field" name="link" placeholder="Link (ixtiyoriy)" />
						<input className="input-field" name="imageUrl" placeholder="Rasm URL (ixtiyoriy)" />
						<input className="input-field" name="videoUrl" placeholder="Video URL (ixtiyoriy)" />
						<textarea className="input-field" name="extraText" placeholder="Qo‘shimcha matn (ixtiyoriy)" rows={2} />
						<button className="btn-primary">Vazifa yaratish</button>
					</div>
					<div className="admin-task-list">
						<div className="admin-task-item">
							<div className="admin-task-title"><b>Demo Task</b> <span className="admin-task-reward">(10 USDT)</span></div>
							<div className="admin-task-desc">Demo task description</div>
							<div className="admin-task-link"><a href="#">Link</a></div>
							<div className="admin-task-img"><img src="https://via.placeholder.com/120" alt="task" /></div>
							<div className="admin-task-video"><a href="#">Video</a></div>
							<div className="admin-task-extra">Qo‘shimcha matn</div>
							<button className="btn-danger" style={{ fontSize: 12, marginTop: 4 }}>O‘chirish</button>
						</div>
					</div>
				</div>
				<div className="admin-card">
					<h2>👤 Foydalanuvchilar</h2>
					<table className="admin-table">
						<thead>
							<tr>
								<th>Username</th>
								<th>Email</th>
								<th>Balance</th>
								<th>Level</th>
								<th>Spent</th>
								<th>Referral Earnings</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td>demo</td>
								<td>demo@example.com</td>
								<td>100</td>
								<td>1</td>
								<td>50</td>
								<td>10</td>
							</tr>
						</tbody>
					</table>
				</div>
				<div className="admin-card">
					<h2>📈 Crypto kurslari</h2>
					<ul className="admin-crypto-list">
						<li>BTC: 50000</li>
						<li>ETH: 3000</li>
					</ul>
				</div>
			</div>
		</div>
	);
};

export default AdminPanel;