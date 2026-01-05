import React from 'react';
import clsx from 'clsx';

const SkeletonLoader = ({
    className,
    variant = 'text', // text, circle, rect
    width,
    height
}) => {
    return (
        <div
            className={clsx(
                "animate-pulse bg-slate-800 rounded",
                variant === 'circle' && "rounded-full",
                className
            )}
            style={{
                width: width,
                height: height
            }}
        />
    );
};

export default SkeletonLoader;
