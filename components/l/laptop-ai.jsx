import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aqx1ni2qk.css';
import '../../css/k/k2-apbbkm.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aqx1ni2qk"/><path class="k2-apbbkm"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:laptop-ai",
	});
}

export default Component;
