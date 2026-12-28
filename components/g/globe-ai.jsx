import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f3axk0bnn.css';
import '../../css/n/nd582ybvh.css';
import '../../css/r/rji-dacmb.css';
import '../../css/f/fj-_i1blt.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f3axk0bnn"/><path class="nd582ybvh"/><path class="rji-dacmb"/><path class="fj-_i1blt"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:globe-ai",
	});
}

export default Component;
