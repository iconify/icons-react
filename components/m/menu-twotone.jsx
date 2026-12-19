import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/i/ihyt9rbzh.css';
import '../../css/g/gbtlyzbwo.css';
import '../../css/f/fhgx8cc5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="ihyt9rbzh"/><path class="gbtlyzbwo"/><path class="fhgx8cc5d"/></g>`,
		"fallback": "fmicon:menu-twotone",
	});
}

export default Component;
