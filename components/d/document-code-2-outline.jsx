import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lqgxpxf7d.css';
import '../../css/w/wdl-ttwhv.css';
import '../../css/c/cf61altop.css';
import '../../css/b/bmh9iabzk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lqgxpxf7d"/><path class="wdl-ttwhv"/><path class="cf61altop"/><path class="bmh9iabzk"/></g>`,
		"fallback": "fmicon:document-code-2-outline",
	});
}

export default Component;
