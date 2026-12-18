import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xn-35qm0s.css';
import '../../css/l/llor94z5r.css';
import '../../css/t/t4tse4_6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xn-35qm0s"/><path class="llor94z5r"/><path class="t4tse4_6c"/></g>`,
		"fallback": "kubai-line:eraser",
	});
}

export default Component;
