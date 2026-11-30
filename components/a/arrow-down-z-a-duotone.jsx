import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dl0mjjbin.css';
import '../../css/h/hplyvw25f.css';
import '../../css/f/fqft6tbxy.css';
import '../../css/u/uy2eoyx2c.css';
import '../../css/p/pe58xv8gu.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/p/pwpf83bor.css';
import '../../css/k/kj0md7bxm.css';
import '../../css/x/xds43894o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dl0mjjbin"/><path class="hplyvw25f"/><path class="fqft6tbxy"/><path class="uy2eoyx2c"/><path class="pe58xv8gu"/><path class="jl6z83j5x"/><path class="wd-bv-4yv"/><path class="pwpf83bor"/><path class="kj0md7bxm"/><path class="xds43894o"/></g>`,
		"fallback": "kineticons:arrow-down-z-a-duotone",
	});
}

export default Component;
