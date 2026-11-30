import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x7d-s03ey.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x7d-s03ey"/>`,
		"fallback": "pinhead:scalene-triangle",
	});
}

export default Component;
