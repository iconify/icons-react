import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v5wom4b-e.css';
import '../../css/j/j_4vg_b4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v5wom4b-e"/><path class="j_4vg_b4b"/></g>`,
		"fallback": "kubai-line:shipping-container",
	});
}

export default Component;
