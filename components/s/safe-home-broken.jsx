import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bh1k32bev.css';
import '../../css/g/gve0u2b4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bh1k32bev"/><path class="gve0u2b4e"/></g>`,
		"fallback": "fmicon:safe-home-broken",
	});
}

export default Component;
