import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dedby3b4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dedby3b4j"/>`,
		"fallback": "iconaut:stairs-up-solid",
	});
}

export default Component;
