import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h32p6gd_b.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h32p6gd_b"/>`,
		"fallback": "pinhead:angry-face-in-circle-outline",
	});
}

export default Component;
