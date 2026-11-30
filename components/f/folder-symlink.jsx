import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pj2yshbjv.css';
import '../../css/y/y8u8dohiv.css';
import '../../css/i/i-vnfcb8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pj2yshbjv"/><path class="y8u8dohiv"/><path class="i-vnfcb8n"/></g>`,
		"fallback": "kubai-line:folder-symlink",
	});
}

export default Component;
