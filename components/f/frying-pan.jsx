import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uys7c_3yh.css';
import '../../css/u/uvhv0mjgf.css';
import '../../css/h/h6ysawb0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uys7c_3yh"/><path class="uvhv0mjgf"/><path class="h6ysawb0u"/></g>`,
		"fallback": "kubai-line:frying-pan",
	});
}

export default Component;
