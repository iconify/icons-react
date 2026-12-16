import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oxde09anm.css';
import '../../css/r/rr-rg2m7r.css';
import '../../css/h/h6u7xnb3k.css';
import '../../css/v/vn5lckqem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oxde09anm"/><path class="rr-rg2m7r"/><path class="h6u7xnb3k"/><path class="vn5lckqem"/></g>`,
		"fallback": "kubai-line:combination-lock",
	});
}

export default Component;
