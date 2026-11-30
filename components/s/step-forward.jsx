import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/inu0pnb3l.css';
import '../../css/s/s6-7_u_4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="inu0pnb3l"/><path class="s6-7_u_4o"/></g>`,
		"fallback": "kubai-line:step-forward",
	});
}

export default Component;
