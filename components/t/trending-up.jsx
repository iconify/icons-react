import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i06-wy27q.css';
import '../../css/i/icc42m0rk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i06-wy27q"/><path class="icc42m0rk"/></g>`,
		"fallback": "kubai-line:trending-up",
	});
}

export default Component;
