import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gk6m5nmgf.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gk6m5nmgf"/>`,
		"fallback": "pinhead:sad-face-in-circle-outline",
	});
}

export default Component;
