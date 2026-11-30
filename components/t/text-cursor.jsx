import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iuzwh_5zx.css';
import '../../css/x/x5deybwmi.css';
import '../../css/x/xpuflsbrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iuzwh_5zx"/><path class="x5deybwmi"/><path class="xpuflsbrh"/></g>`,
		"fallback": "kineticons:text-cursor",
	});
}

export default Component;
