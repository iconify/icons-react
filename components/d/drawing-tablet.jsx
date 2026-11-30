import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tynygwbhs.css';
import '../../css/w/wx2k-rbse.css';
import '../../css/p/p2w5t5b4z.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tynygwbhs"/><path class="wx2k-rbse"/><path class="p2w5t5b4z"/></g>`,
		"fallback": "kubai-duotone:drawing-tablet",
	});
}

export default Component;
