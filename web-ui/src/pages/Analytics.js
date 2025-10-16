// src/Analytics.js
import React from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';

const Analytics = ({ setPage, setInputType, handleHome }) => {

    const itemData = [
        {
            img: 'pic2.png',
            title: 'Density Plot',
            author : "Sai Teja"
        },
        {
            img: 'pic4.png',
            title: 'Heat Map(Correlation matrix)',
            author : "Rakesh"
        },
        {
            img: 'pic3.png',
            title: 'Linear Model Plot',
            author : "Rakesh"
        },
        {
            img: 'pic1.png',
            title: 'Density plot',
            author : "Anirudh",
            
        },
        {
            img: 'pic5.png',
            title: 'Pair Plot',
            author : "Sai Teja"
        },
        {
            img: 'pic6.png',
            title: 'Pie Chart',
            author : "Anirudh"
        }

    ];

    return (
        <div className="container mt-3 w-75 myshadow p-4 bg-form" style={{ height: '230vh' }}>            
            <ImageList >
                {itemData.map((item) => (
                    <ImageListItem key={item.img} style={{margin:"5px"}} className='border p-3 shadow'>
                        <img
                            srcSet={`${item.img}?w=220&fit=crop&auto=format&dpr=2 2x`}
                            src={`${item.img}?w=220&fit=crop&auto=format`}
                            alt={item.title}
                            loading="lazy"
                        />
                        <ImageListItemBar
                            title={item.title}
                            subtitle={<span>by: {item.author}</span>}
                            position="below"
                        />
                    </ImageListItem>
                ))}
            </ImageList>
        </div>
    );
};

export default Analytics;




