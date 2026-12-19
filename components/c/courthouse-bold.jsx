import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q13_4mwew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q13_4mwew"/>`,
		"fallback": "fmicon:courthouse-bold",
	});
}

export default Component;
