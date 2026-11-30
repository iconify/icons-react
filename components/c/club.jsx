import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p7_sq5bkv.css';
import '../../css/r/ropp7jpwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p7_sq5bkv"/><path class="ropp7jpwb"/></g>`,
		"fallback": "kubai-line:club",
	});
}

export default Component;
