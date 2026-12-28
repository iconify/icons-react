import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bqvi_bc0b.css';
import '../../css/m/mdkheubrq.css';
import '../../css/n/nq234umzs.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bqvi_bc0b"/><path class="mdkheubrq"/><path class="nq234umzs"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:briefcase-ai",
	});
}

export default Component;
