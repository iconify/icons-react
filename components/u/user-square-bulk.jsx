import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eglsnnbuu.css';
import '../../css/z/zoj6814sy.css';
import '../../css/w/wq8ei8b-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eglsnnbuu"/><path class="zoj6814sy"/><path class="wq8ei8b-c"/></g>`,
		"fallback": "fmicon:user-square-bulk",
	});
}

export default Component;
