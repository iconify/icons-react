import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/ucs7_ohzj.css';
import '../../css/n/nhkmb1xwr.css';
import '../../css/g/g5fcbqbnu.css';
import '../../css/d/d8gak3o_m.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGcmAQ5bco" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ucs7_ohzj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nhkmb1xwr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g5fcbqbnu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d8gak3o_m"/></g></mask><rect mask="url(#SVGcmAQ5bco)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:clock-arrow-right-filled",
	});
}

export default Component;
