import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/k1dg93_pu.css';
import '../../css/e/ezmm425jt.css';
import '../../css/s/sie-zsbta.css';
import '../../css/m/m8z7zkbik.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG2PfVlcMw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k1dg93_pu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ezmm425jt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sie-zsbta"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m8z7zkbik"/></g></mask><rect mask="url(#SVG2PfVlcMw)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:shrink-arrows-filled",
	});
}

export default Component;
