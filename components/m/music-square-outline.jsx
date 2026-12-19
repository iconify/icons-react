import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/d/dxw7i3bvv.css';
import '../../css/v/vmht8accz.css';
import '../../css/d/dvd9w4bpp.css';
import '../../css/v/vkr288b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="dxw7i3bvv"/><path class="vmht8accz"/><path class="dvd9w4bpp"/><path class="vkr288b6v"/></g>`,
		"fallback": "fmicon:music-square-outline",
	});
}

export default Component;
