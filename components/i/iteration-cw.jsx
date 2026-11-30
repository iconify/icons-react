import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m2r_1fbmv.css';
import '../../css/s/s42x0-bqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m2r_1fbmv"/><path class="s42x0-bqg"/></g>`,
		"fallback": "kubai-line:iteration-cw",
	});
}

export default Component;
