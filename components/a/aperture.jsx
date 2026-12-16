import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wqrq_b82o.css';
import '../../css/p/pvh_w0bfl.css';
import '../../css/z/z_zxarq2w.css';
import '../../css/m/m-1gnccdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow wqrq_b82o"/><path class="pvh_w0bfl wm-shadow"/><path class="z_zxarq2w"/><path class="m-1gnccdr"/></g>`,
		"fallback": "withicons-brutal:aperture",
	});
}

export default Component;
