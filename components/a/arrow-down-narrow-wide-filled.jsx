import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/f/fxwrtzuep.css';
import '../../css/h/hq66rvvmt.css';
import '../../css/m/m3koyfgfl.css';
import '../../css/g/g9c4ykb9u.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjVeeAdsm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jl6z83j5x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fxwrtzuep"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hq66rvvmt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m3koyfgfl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g9c4ykb9u"/></g></mask><rect mask="url(#SVGjVeeAdsm)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-down-narrow-wide-filled",
	});
}

export default Component;
