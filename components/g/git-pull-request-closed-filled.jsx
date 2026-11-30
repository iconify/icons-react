import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/qqzww5fdw.css';
import '../../css/g/gfy1lkcbj.css';
import '../../css/q/qgcimfbjv.css';
import '../../css/h/hhl6m7h4m.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGsIJP05bs" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qqzww5fdw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gfy1lkcbj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qgcimfbjv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hhl6m7h4m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n73pbuwgr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z1_2f3d9v"/></g></mask><rect mask="url(#SVGsIJP05bs)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:git-pull-request-closed-filled",
	});
}

export default Component;
