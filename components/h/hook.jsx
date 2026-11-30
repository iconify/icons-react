import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fa_r6oplu.css';
import '../../css/v/vr0f0beyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fa_r6oplu"/><path class="vr0f0beyg"/></g>`,
		"fallback": "kubai-line:hook",
	});
}

export default Component;
