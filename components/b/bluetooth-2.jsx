import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/s3h_imbel.css';
import '../../css/f/f-pwp4bia.css';
import '../../css/p/panxnebxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="s3h_imbel"/><path class="f-pwp4bia"/><path class="panxnebxp"/></g>`,
		"fallback": "fmicon:bluetooth-2",
	});
}

export default Component;
