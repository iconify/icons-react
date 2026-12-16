import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fk5n5yg7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fk5n5yg7u"/>`,
		"fallback": "iconaut:audio-to-music-solid",
	});
}

export default Component;
