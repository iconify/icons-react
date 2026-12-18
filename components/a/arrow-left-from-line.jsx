import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/puolaabmm.css';
import '../../css/q/qvhj_i2uk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="puolaabmm"/><path class="qvhj_i2uk"/></g>`,
		"fallback": "kubai-line:arrow-left-from-line",
	});
}

export default Component;
