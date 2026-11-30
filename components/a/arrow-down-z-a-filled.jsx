import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/p/pwpf83bor.css';
import '../../css/k/kj0md7bxm.css';
import '../../css/x/xds43894o.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGHB72mbjB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jl6z83j5x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wd-bv-4yv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pwpf83bor"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kj0md7bxm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xds43894o"/></g></mask><rect mask="url(#SVGHB72mbjB)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-down-z-a-filled",
	});
}

export default Component;
