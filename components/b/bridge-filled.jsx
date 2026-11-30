import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/n_2j1f9to.css';
import '../../css/t/t_qh6sbsu.css';
import '../../css/x/x537r-bhs.css';
import '../../css/h/h5-zs685i.css';
import '../../css/u/u3f0twpja.css';
import '../../css/i/i4qhi8b3h.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQpsMdcWC" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n_2j1f9to"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_qh6sbsu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x537r-bhs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h5-zs685i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u3f0twpja"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i4qhi8b3h"/></g></mask><rect mask="url(#SVGQpsMdcWC)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:bridge-filled",
	});
}

export default Component;
