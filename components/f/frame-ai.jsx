import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iug8rx32m.css';
import '../../css/h/hx4uobbye.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iug8rx32m"/><path class="hx4uobbye"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:frame-ai",
	});
}

export default Component;
