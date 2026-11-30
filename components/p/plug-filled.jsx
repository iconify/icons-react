import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/d2h0cpn8u.css';
import '../../css/d/djjffpfkt.css';
import '../../css/k/kf55s9joa.css';
import '../../css/l/lalwuobam.css';
import '../../css/y/ybh-fubno.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGKUjcUccT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d2h0cpn8u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="djjffpfkt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kf55s9joa"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lalwuobam"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ybh-fubno"/></g></mask><rect mask="url(#SVGKUjcUccT)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:plug-filled",
	});
}

export default Component;
