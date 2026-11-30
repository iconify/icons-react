import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xhifefboz.css';
import '../../css/w/w6ur7qdfw.css';
import '../../css/h/hu9-iirlw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xhifefboz"/><path class="w6ur7qdfw"/><path class="hu9-iirlw"/></g>`,
		"fallback": "kubai-line:align-start-vertical",
	});
}

export default Component;
