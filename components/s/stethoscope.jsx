import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bs6si2-sy.css';
import '../../css/v/v_9qm10eg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bs6si2-sy"/><path class="v_9qm10eg"/></g>`,
		"fallback": "kubai-line:stethoscope",
	});
}

export default Component;
