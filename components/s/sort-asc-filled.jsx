import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/s/s--3ooryn.css';
import '../../css/n/n6em9757o.css';
import '../../css/t/t33f_gbzo.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGuKXfAbgT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yw227t0mb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wd-bv-4yv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s--3ooryn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n6em9757o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t33f_gbzo"/></g></mask><rect mask="url(#SVGuKXfAbgT)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:sort-asc-filled",
	});
}

export default Component;
