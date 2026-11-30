import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/erldqe4zb.css';
import '../../css/m/m61addc0t.css';
import '../../css/y/y_8ladbdn.css';
import '../../css/r/r9escw61m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="erldqe4zb"/><path class="m61addc0t"/><path class="y_8ladbdn"/><path class="r9escw61m"/></g>`,
		"fallback": "kubai-line:clover",
	});
}

export default Component;
