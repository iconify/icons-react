import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/l7sjsobyq.css';
import '../../css/a/aqntzii0e.css';
import '../../css/c/c9qlw992n.css';
import '../../css/z/zpux6s2sr.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGSCjRKcTZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l7sjsobyq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aqntzii0e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c9qlw992n"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zpux6s2sr"/></g></mask><rect mask="url(#SVGSCjRKcTZ)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:saudi-riyal-filled",
	});
}

export default Component;
