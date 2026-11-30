import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t12ac4bzp.css';
import '../../css/i/i2cjfob6h.css';
import '../../css/u/u429nn4qo.css';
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
		"content": `<g class="dt0cm9dhy"><path class="t12ac4bzp"/><path class="i2cjfob6h"/><path class="u429nn4qo"/><path class="iuzwh_5zx"/><path class="x5deybwmi"/><path class="xpuflsbrh"/></g>`,
		"fallback": "kineticons:text-cursor-duotone",
	});
}

export default Component;
