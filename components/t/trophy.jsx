import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y1nv0_bpm.css';
import '../../css/k/ka58oebha.css';
import '../../css/q/qsl0mvbxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y1nv0_bpm"/><path class="ka58oebha"/><path class="qsl0mvbxo"/></g>`,
		"fallback": "kubai-line:trophy",
	});
}

export default Component;
