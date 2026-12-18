import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wg2_uwsqb.css';
import '../../css/t/toxtmpr_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wg2_uwsqb"/><path class="toxtmpr_i"/></g>`,
		"fallback": "kubai-line:rotate-cw",
	});
}

export default Component;
