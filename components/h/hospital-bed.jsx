import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ug10o2bmd.css';
import '../../css/p/p6f46rbfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ug10o2bmd"/><path class="p6f46rbfg"/></g>`,
		"fallback": "kubai-line:hospital-bed",
	});
}

export default Component;
