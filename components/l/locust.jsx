import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mxw674btu.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mxw674btu"/>`,
		"fallback": "devicon:locust",
	});
}

export default Component;
