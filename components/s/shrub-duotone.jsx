import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xhhk44bxb.css';
import '../../css/r/ry3ixfbip.css';
import '../../css/j/jh9vsn9vr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xhhk44bxb"/><path class="ry3ixfbip"/><path class="jh9vsn9vr"/><path class="xhhk44bxb"/></g>`,
		"fallback": "kineticons:shrub-duotone",
	});
}

export default Component;
