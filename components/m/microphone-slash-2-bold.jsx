import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ruxu-8b3i.css';
import '../../css/x/xegngmf-j.css';
import '../../css/y/y0_7zj91s.css';
import '../../css/p/p_h1oo3py.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ruxu-8b3i"/><path class="xegngmf-j"/><path class="y0_7zj91s"/><path class="p_h1oo3py"/></g>`,
		"fallback": "fmicon:microphone-slash-2-bold",
	});
}

export default Component;
