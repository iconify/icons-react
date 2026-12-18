import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x1f4lc3zb.css';
import '../../css/a/axd3ie84n.css';
import '../../css/i/i0syplbsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x1f4lc3zb"/><path class="axd3ie84n"/><path class="i0syplbsp"/></g>`,
		"fallback": "kubai-line:align-horizontal-justify-center",
	});
}

export default Component;
