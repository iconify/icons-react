import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/hbepn3mdc.css';
import '../../css/m/mj7spjpcq.css';
import '../../css/p/pyuoz4b4d.css';
import '../../css/s/sxf0jm3ng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="hbepn3mdc wm-shadow"/><path class="mj7spjpcq wm-shadow"/><path class="pyuoz4b4d"/><path class="sxf0jm3ng"/></g>`,
		"fallback": "withicons-brutal:football",
	});
}

export default Component;
