import { useState } from "react";
import styles from "./ImageUploader.module.css"
import { useEffect } from "react";

export default function ImageUploader({setSelectedImage, oldImgUrl, isEditMode}) {
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if(isEditMode && oldImgUrl){
      setPreviewUrl(oldImgUrl);
    }
  }, [oldImgUrl]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedImage(file);

    // create a preview URL
    const imageUrl = URL.createObjectURL(file);
    setPreviewUrl(imageUrl);
  };

  const handleClear = () => {
    setSelectedImage(oldImgUrl);
    setPreviewUrl(null);
  };

  const resetImg = () => {
    setSelectedImage(oldImgUrl);
    setPreviewUrl(oldImgUrl);
  }

  return (
    <div className={styles["image-uploader"]}>
      <label className={styles['input-label']}>
        <p className={styles.hwrapper}>Upload image: {isEditMode && <button type="button" className={`${styles['reset-btn']} ${styles.btn}`} onClick={resetImg}>Reset</button>}</p>
        <input type="file" accept="image/*" onChange={handleImageChange} />
      </label>

      {previewUrl && (
        <div className={styles["preview-wrapper"]}>
          <img src={previewUrl} alt="Preview" className={styles["preview-img"]} />
          <button type="button" onClick={handleClear} className={`${styles.btn} ${styles['clear-img-btn']}`}>Clear</button>
        </div>
      )}
    </div>
  );
}