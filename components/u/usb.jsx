import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e_73d9bzx.css';
import '../../css/m/mewxv8bdy.css';
import '../../css/v/vdzn466ud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="e_73d9bzx wm-shadow"/><path class="mewxv8bdy wm-shadow"/><path class="vdzn466ud"/></g>`,
		"fallback": "withicons-brutal:usb",
	});
}

export default Component;
