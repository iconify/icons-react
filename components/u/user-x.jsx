import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n8y38nb6e.css';
import '../../css/d/d0u0sxbkx.css';
import '../../css/q/qvy39sbvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n8y38nb6e"/><path class="d0u0sxbkx"/><path class="qvy39sbvo"/></g>`,
		"fallback": "kubai-line:user-x",
	});
}

export default Component;
