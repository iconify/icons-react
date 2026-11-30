import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/k6c3mtgma.css';
import '../../css/g/gybm8laet.css';
import '../../css/b/bkt4fnbwr.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/c/c7ekmg1dr.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGAkvHAdpn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k6c3mtgma"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gybm8laet"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bkt4fnbwr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c7ekmg1dr"/></g></mask><rect mask="url(#SVGAkvHAdpn)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:timer-off-filled",
	});
}

export default Component;
