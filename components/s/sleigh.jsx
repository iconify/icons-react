import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vcb-08bpw.css';
import '../../css/a/a84n_d9ln.css';
import '../../css/v/vjmuq2bej.css';
import '../../css/a/a5jzhutmn.css';
import '../../css/h/hslg7-tvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="vcb-08bpw wm-shadow"/><path class="a84n_d9ln"/><path class="vjmuq2bej"/><path class="a5jzhutmn"/><path class="hslg7-tvf wm-a"/></g>`,
		"fallback": "withicons-retro:sleigh",
	});
}

export default Component;
