import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zog-5ij3o.css';
import '../../css/b/bqnbcfb3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zog-5ij3o"/><path class="bqnbcfb3r"/></g>`,
		"fallback": "fmicon:candle-2-bold",
	});
}

export default Component;
