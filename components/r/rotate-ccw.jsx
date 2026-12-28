import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y7lrxobsk.css';
import '../../css/i/i7jmu8bhb.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y7lrxobsk"/><path class="i7jmu8bhb"/></g>`,
		"fallback": "kubai-duotone:rotate-ccw",
	});
}

export default Component;
