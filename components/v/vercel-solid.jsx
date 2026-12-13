import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lgzdvou2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lgzdvou2q"/>`,
		"fallback": "iconaut:vercel-solid",
	});
}

export default Component;
