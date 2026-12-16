import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ktng84buq.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ktng84buq"/>`,
		"fallback": "pinhead:pentagram-in-circle-outline",
	});
}

export default Component;
