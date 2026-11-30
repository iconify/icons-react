import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/ka33u2bhe.css';
import '../../css/a/a8134kb-k.css';
import '../../css/l/ll-kh-bvh.css';
import '../../css/u/uii-qib3b.css';
import '../../css/v/v94u-l3rs.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGl6B3LA0u" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ka33u2bhe"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a8134kb-k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ll-kh-bvh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uii-qib3b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v94u-l3rs"/></g></mask><rect mask="url(#SVGl6B3LA0u)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:rose-filled",
	});
}

export default Component;
