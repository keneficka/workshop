import styles from './VideoPlayer.module.css'

interface videoProps {
    videoUrl: string;
}

export default function VideoPlayer({ videoUrl }: videoProps) {
    return (
        <div className={styles.videowrapper}>
            <video controls className={styles.videoplayer}>
                <source src={videoUrl} type="video/mp4"/>
            </video>
        </div>
    )
}   