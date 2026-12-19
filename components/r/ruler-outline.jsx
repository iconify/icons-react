import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/luytnqqls.css';
import '../../css/e/epae9hztd.css';
import '../../css/x/xo66d5b0r.css';
import '../../css/j/jpu1gjbps.css';
import '../../css/y/yt3jy7g7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="luytnqqls"/><path class="epae9hztd"/><path class="xo66d5b0r"/><path class="jpu1gjbps"/><path class="yt3jy7g7j"/></g>`,
		"fallback": "fmicon:ruler-outline",
	});
}

export default Component;
