import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tynygwbhs.css';
import '../../css/j/j-ngsl-7z.css';
import '../../css/m/m1ws64byf.css';
import '../../css/y/ycqlk5bvx.css';
import '../../css/q/qe8-2zbhl.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tynygwbhs"/><path class="j-ngsl-7z"/><path class="m1ws64byf"/><path class="ycqlk5bvx"/><path class="qe8-2zbhl"/></g>`,
		"fallback": "kubai-duotone:abacus",
	});
}

export default Component;
