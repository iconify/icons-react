import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ct3wp8szt.css';
import '../../css/o/oqrcvpbly.css';
import '../../css/z/ziux8lrgt.css';
import '../../css/r/rkwdbtb5c.css';
import '../../css/n/nu04n9oqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ct3wp8szt"/><path class="oqrcvpbly"/><path class="ziux8lrgt"/><path class="rkwdbtb5c"/><path class="nu04n9oqd"/></g>`,
		"fallback": "kubai-line:bell-ring",
	});
}

export default Component;
