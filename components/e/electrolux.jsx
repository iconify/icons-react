import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/me1peb59o.css';

const viewBox = {"width":218.002,"height":49.993};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="me1peb59o"/>`,
		"fallback": "thesvg-color:electrolux",
	});
}

export default Component;
