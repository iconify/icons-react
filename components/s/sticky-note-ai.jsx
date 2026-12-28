import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v0_1z_-am.css';
import '../../css/z/z3zaln6cs.css';
import '../../css/v/vki8hvbzo.css';
import '../../css/i/iref20bfi.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v0_1z_-am"/><path class="z3zaln6cs"/><path class="vki8hvbzo"/><path class="iref20bfi"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:sticky-note-ai",
	});
}

export default Component;
