import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z8x_nskfm.css';
import '../../css/t/tynygwbhs.css';
import '../../css/s/shta4tb4s.css';
import '../../css/x/xxhl_qq4y.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVG32nzvebq" clipPathUnits="userSpaceOnUse"><path class="z8x_nskfm"/></clipPath></defs><path class="tynygwbhs"/><g clip-path="url(#SVG32nzvebq)"><path class="shta4tb4s"/></g><path class="xxhl_qq4y"/></g>`,
		"fallback": "kubai-duotone:inbox-arrow-down",
	});
}

export default Component;
