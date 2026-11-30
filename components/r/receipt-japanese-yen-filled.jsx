import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/p15ms_bzf.css';
import '../../css/z/zvolb05pr.css';
import '../../css/p/paxsmkwqu.css';
import '../../css/h/hij5dtgzr.css';
import '../../css/u/utm_nybnz.css';
import '../../css/k/kgj-2cc9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGxVWMCbFS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="p15ms_bzf"/><path class="zvolb05pr"/><path class="paxsmkwqu"/><path class="hij5dtgzr"/></mask><g mask="url(#SVGxVWMCbFS)"><path class="utm_nybnz"/><path class="kgj-2cc9w"/></g></g>`,
		"fallback": "kineticons:receipt-japanese-yen-filled",
	});
}

export default Component;
