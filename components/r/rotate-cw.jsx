import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ellfedf5k.css';
import '../../css/t/tnzl-8b0n.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ellfedf5k"/><path class="tnzl-8b0n"/></g>`,
		"fallback": "kubai-duotone:rotate-cw",
	});
}

export default Component;
