import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pc_svlbca.css';
import '../../css/d/ducz8jvpc.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/x/xgbb4282s.css';
import '../../css/c/c438ceftc.css';
import '../../css/w/wveor6bwl.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/x/xb1v5rxjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pc_svlbca"/><path class="ducz8jvpc"/><path class="s8-s61bjk"/><path class="xgbb4282s"/><path class="c438ceftc"/><path class="wveor6bwl"/><path class="sxs-rfblv"/><path class="xb1v5rxjh"/></g>`,
		"fallback": "kineticons:pin-off-duotone",
	});
}

export default Component;
