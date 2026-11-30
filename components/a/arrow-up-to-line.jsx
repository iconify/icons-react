import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iq63o3bun.css';
import '../../css/g/g6u_r8eec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iq63o3bun"/><path class="g6u_r8eec"/></g>`,
		"fallback": "kubai-line:arrow-up-to-line",
	});
}

export default Component;
