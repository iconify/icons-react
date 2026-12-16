import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z6jb7d--e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z6jb7d--e"/>`,
		"fallback": "iconaut:audio-to-video-solid",
	});
}

export default Component;
