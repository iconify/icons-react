import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c386cobzn.css';
import '../../css/g/g07s71eop.css';
import '../../css/x/xbij6_b1z.css';
import '../../css/g/gkija1baz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c386cobzn"/><path class="g07s71eop"/><path class="xbij6_b1z"/><path class="gkija1baz"/></g>`,
		"fallback": "fmicon:mirroring-screen-outline",
	});
}

export default Component;
