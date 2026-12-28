import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q0u8olb1k.css';
import '../../css/m/mfw7e9bxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q0u8olb1k"/><path class="mfw7e9bxs"/></g>`,
		"fallback": "vadivam:globe-x",
	});
}

export default Component;
