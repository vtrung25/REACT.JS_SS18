import React, { useCallback, useState } from 'react'

interface State {
  color: string
}

function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState<State>({ color: "#ffffffff" });

  const handleChangeColor = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSelectedColor({ color: event.target.value });
    },
    []
  );

  return (
    <div>
      <h2>Color Picker</h2>
      <label>Màu người dùng chọn</label><br />
      <input
        type="color"
        value={selectedColor.color}
        onChange={handleChangeColor}
      />
      <div style={{ marginTop: "20px" }}>
        <p>màu hiển thị: </p>
        <span
          style={{
            display: "inline-block",
            width: "100px",
            height: "50px",
            backgroundColor: selectedColor.color,
            border: "1px solid #000",
          }}
        />
      </div>
    </div>
  )
}

export default ColorPicker
