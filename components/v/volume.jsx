import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bhxz67pxt.css';
import '../../css/h/h9zp6cbji.css';
import '../../css/p/pnqsj1_wk.css';
import '../../css/m/mt5ctipmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bhxz67pxt"/><path class="h9zp6cbji"/><path class="pnqsj1_wk"/><path class="mt5ctipmb"/></g>`,
		"fallback": "kubai-line:volume",
	});
}

export default Component;
