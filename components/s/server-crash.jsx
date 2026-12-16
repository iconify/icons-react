import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e0huyc-tk.css';
import '../../css/n/ntqvebb7i.css';
import '../../css/f/fwhvacbsa.css';
import '../../css/x/xujl8v3nv.css';
import '../../css/o/ov0muyhqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="e0huyc-tk wm-shadow"/><path class="ntqvebb7i wm-shadow"/><path class="fwhvacbsa"/><path class="xujl8v3nv"/><path class="ov0muyhqq wm-s"/></g>`,
		"fallback": "withicons-brutal:server-crash",
	});
}

export default Component;
