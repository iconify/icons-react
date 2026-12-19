import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q7cccqb3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q7cccqb3o"/>`,
		"fallback": "fmicon:maximize-3-bold",
	});
}

export default Component;
