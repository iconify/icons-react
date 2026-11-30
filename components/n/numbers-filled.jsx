import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/s4mi5qfth.css';
import '../../css/s/stqcb1s1d.css';
import '../../css/d/d9q8a5b6e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGApaD8dil" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s4mi5qfth"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="stqcb1s1d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d9q8a5b6e"/></g></mask><rect mask="url(#SVGApaD8dil)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:numbers-filled",
	});
}

export default Component;
