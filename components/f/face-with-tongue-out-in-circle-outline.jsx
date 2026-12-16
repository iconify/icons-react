import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yy-pfwi4m.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yy-pfwi4m"/>`,
		"fallback": "pinhead:face-with-tongue-out-in-circle-outline",
	});
}

export default Component;
