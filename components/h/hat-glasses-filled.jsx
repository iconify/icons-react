import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/m_dsl4bzz.css';
import '../../css/u/u380obcxu.css';
import '../../css/k/k187sabpz.css';
import '../../css/q/quqxx_bvb.css';
import '../../css/q/qflh5uanp.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGn04I0JUg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m_dsl4bzz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u380obcxu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k187sabpz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="quqxx_bvb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qflh5uanp"/></g></mask><rect mask="url(#SVGn04I0JUg)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:hat-glasses-filled",
	});
}

export default Component;
