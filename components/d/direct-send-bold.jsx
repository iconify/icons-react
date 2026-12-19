import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/a/ayebh7bqs.css';
import '../../css/h/huuy_6ini.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fqfo3z1lb"/><path class="ayebh7bqs"/><path class="huuy_6ini"/></g>`,
		"fallback": "fmicon:direct-send-bold",
	});
}

export default Component;
