import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tynygwbhs.css';
import '../../css/s/sgdzwovrr.css';
import '../../css/z/zj65-7rkq.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tynygwbhs"/><path class="sgdzwovrr"/><path class="zj65-7rkq"/></g>`,
		"fallback": "kubai-duotone:terminal",
	});
}

export default Component;
