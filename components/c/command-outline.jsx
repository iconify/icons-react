import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/by404fytb.css';
import '../../css/d/dl_w6nvbc.css';
import '../../css/h/h_onkbb9c.css';
import '../../css/z/ztu0c0bhz.css';
import '../../css/x/x5dcmhb9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="by404fytb"/><path class="dl_w6nvbc"/><path class="h_onkbb9c"/><path class="ztu0c0bhz"/><path class="x5dcmhb9l"/></g>`,
		"fallback": "fmicon:command-outline",
	});
}

export default Component;
