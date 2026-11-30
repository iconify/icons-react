import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cws_pbcsi.css';
import '../../css/y/y6l0rlbwx.css';
import '../../css/t/tkozy5quc.css';
import '../../css/z/zz86wobgl.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/g/gflairbtv.css';
import '../../css/m/m5a5tobhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cws_pbcsi"/><path class="y6l0rlbwx"/><path class="tkozy5quc"/><path class="zz86wobgl"/><path class="sxs-rfblv"/><path class="gflairbtv"/><path class="m5a5tobhk"/></g>`,
		"fallback": "kineticons:cctv-off-duotone",
	});
}

export default Component;
