import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u9c-lvb-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u9c-lvb-b"/>`,
		"fallback": "fmicon:rotate-left-bold",
	});
}

export default Component;
