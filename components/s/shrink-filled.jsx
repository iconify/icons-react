import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/p4jt1wg-d.css';
import '../../css/c/c7x0_ybjo.css';
import '../../css/t/tox2dm_cq.css';
import '../../css/g/g3ylfibfe.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGc8If4cjr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p4jt1wg-d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c7x0_ybjo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tox2dm_cq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g3ylfibfe"/></g></mask><rect mask="url(#SVGc8If4cjr)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:shrink-filled",
	});
}

export default Component;
