import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uzu-udbmv.css';
import '../../css/k/k2-apbbkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uzu-udbmv"/><path class="k2-apbbkm"/></g>`,
		"fallback": "kubai-line:laptop",
	});
}

export default Component;
