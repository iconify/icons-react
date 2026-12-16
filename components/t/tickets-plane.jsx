import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qp4wk3bgz.css';
import '../../css/p/pb7orxz5u.css';
import '../../css/f/fh13fid9t.css';
import '../../css/z/zh1dode_m.css';
import '../../css/y/yiiq16piw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qp4wk3bgz wm-shadow"/><path class="pb7orxz5u"/><path class="fh13fid9t"/><path class="zh1dode_m"/><path class="wm-s yiiq16piw"/></g>`,
		"fallback": "withicons-retro:tickets-plane",
	});
}

export default Component;
