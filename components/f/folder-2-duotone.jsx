import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lgrsz6ayt.css';
import '../../css/c/ccf255bgl.css';
import '../../css/r/rnpd2kbvx.css';
import '../../css/i/i12xy3bhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lgrsz6ayt"/><path class="ccf255bgl"/></g><path class="rnpd2kbvx"/><path class="i12xy3bhs"/></g>`,
		"fallback": "fmicon:folder-2-duotone",
	});
}

export default Component;
