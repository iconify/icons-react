import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c201mrift.css';
import '../../css/m/m47midzaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c201mrift secondary"/><path class="m47midzaa primary"/>`,
		"fallback": "iconaut:vercel-duo",
	});
}

export default Component;
