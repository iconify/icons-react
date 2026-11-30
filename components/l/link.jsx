import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kt_ptrdfh.css';
import '../../css/m/mfyw3eb2z.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kt_ptrdfh"/><path class="mfyw3eb2z"/></g>`,
		"fallback": "kubai-duotone:link",
	});
}

export default Component;
