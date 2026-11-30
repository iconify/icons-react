import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/f/fxwrtzuep.css';
import '../../css/x/xfg36gt0g.css';
import '../../css/m/m3koyfgfl.css';
import '../../css/s/s--3ooryn.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGntMvBbvq" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jl6z83j5x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fxwrtzuep"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xfg36gt0g"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m3koyfgfl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s--3ooryn"/></g></mask><rect mask="url(#SVGntMvBbvq)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:sort-desc-filled",
	});
}

export default Component;
