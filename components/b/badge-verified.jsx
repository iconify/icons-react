import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rh_dhyboq.css';
import '../../css/j/jjeos_s8e.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rh_dhyboq"/><path class="jjeos_s8e"/></g>`,
		"fallback": "kubai-duotone:badge-verified",
	});
}

export default Component;
