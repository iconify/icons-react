import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ivbj4-bzs.css';
import '../../css/k/kyjmornss.css';
import '../../css/n/nmav_qcvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ivbj4-bzs"/><path class="kyjmornss"/><path class="nmav_qcvs"/></g>`,
		"fallback": "kubai-line:folder-up",
	});
}

export default Component;
