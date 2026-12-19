import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e2uq2dzyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e2uq2dzyj"/>`,
		"fallback": "qingicon:eraser",
	});
}

export default Component;
