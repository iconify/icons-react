import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qe9p7abfb.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qe9p7abfb"/>`,
		"fallback": "devicon:oraclecloudintegrator",
	});
}

export default Component;
