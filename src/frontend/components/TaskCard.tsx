import React from 'react';

interface TaskCardProps {
    title: string;
    description: string;
    imageUrl?: string;
    videoUrl?: string;
    reward: number;
    level: number;
}

const TaskCard: React.FC<TaskCardProps> = ({ title, description, imageUrl, videoUrl, reward, level }) => {
    return (
        <div className="task-card">
            <h3>{title}</h3>
            <p>{description}</p>
            {imageUrl && <img src={imageUrl} alt={title} />}
            {videoUrl && (
                <div className="video-container">
                    <video controls>
                        <source src={videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            )}
            <div className="task-reward">
                <span>Reward: {reward} USDT</span>
                <span>Level: {level}</span>
            </div>
        </div>
    );
};

export default TaskCard;