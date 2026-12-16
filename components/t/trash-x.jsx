import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rrdr43bit.css';
import '../../css/f/fv6lsyb1l.css';
import '../../css/b/bb7lylbga.css';
import '../../css/h/h04laepag.css';
import '../../css/p/pxgkkn80s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="rrdr43bit wm-shadow"/><path class="fv6lsyb1l wm-shadow"/><path class="bb7lylbga"/><path class="h04laepag"/><path class="pxgkkn80s wm-s"/></g>`,
		"fallback": "withicons-brutal:trash-x",
	});
}

export default Component;
