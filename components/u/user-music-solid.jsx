import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ncsu24daa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ncsu24daa"/>`,
		"fallback": "iconaut:user-music-solid",
	});
}

export default Component;
