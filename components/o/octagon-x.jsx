import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z677yybhb.css';
import '../../css/f/f7gixw3hr.css';
import '../../css/v/v6ups2b_y.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="z677yybhb"/><path class="f7gixw3hr"/><path class="v6ups2b_y"/></g>`,
		"fallback": "kubai-duotone:octagon-x",
	});
}

export default Component;
