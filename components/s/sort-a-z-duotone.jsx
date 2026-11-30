import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dl0mjjbin.css';
import '../../css/f/f5msreduh.css';
import '../../css/v/vbm0oib0f.css';
import '../../css/y/ys6wx3dls.css';
import '../../css/i/iwm636vhk.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/f/fxwrtzuep.css';
import '../../css/j/jbhgsbesg.css';
import '../../css/l/lz-8-nj8v.css';
import '../../css/b/bjx_ambbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dl0mjjbin"/><path class="f5msreduh"/><path class="vbm0oib0f"/><path class="ys6wx3dls"/><path class="iwm636vhk"/><path class="jl6z83j5x"/><path class="fxwrtzuep"/><path class="jbhgsbesg"/><path class="lz-8-nj8v"/><path class="bjx_ambbj"/></g>`,
		"fallback": "kineticons:sort-a-z-duotone",
	});
}

export default Component;
