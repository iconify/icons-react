import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bslz-wbzq.css';
import '../../css/w/w5swfob7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bslz-wbzq"/><path class="w5swfob7r"/></g>`,
		"fallback": "fmicon:flash-circle-essetional-outline",
	});
}

export default Component;
