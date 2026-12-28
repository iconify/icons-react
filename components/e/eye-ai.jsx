import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n0q5ctj2m.css';
import '../../css/m/mk96jabzh.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n0q5ctj2m"/><path class="mk96jabzh"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:eye-ai",
	});
}

export default Component;
