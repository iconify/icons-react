import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/d8vkvfvxh.css';
import '../../css/p/pq72greyk.css';
import '../../css/d/d6qhlacyw.css';
import '../../css/x/x49616e_a.css';
import '../../css/r/rpah_xbnh.css';
import '../../css/f/fb1abzbhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="d8vkvfvxh"/><path class="pq72greyk"/><path class="d6qhlacyw"/><path class="x49616e_a"/><path class="rpah_xbnh"/><path class="fb1abzbhe"/></g>`,
		"fallback": "fmicon:arrow-swap-broken",
	});
}

export default Component;
