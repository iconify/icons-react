import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x1f4lc3zb.css';
import '../../css/o/oorbizavx.css';
import '../../css/t/th_2vrbuv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x1f4lc3zb"/><path class="oorbizavx"/><path class="th_2vrbuv"/></g>`,
		"fallback": "kubai-line:separator-vertical",
	});
}

export default Component;
