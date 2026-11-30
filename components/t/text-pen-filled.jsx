import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/s34nwhb9r.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/u/uj0zmkb-w.css';
import '../../css/a/atcmkbu4x.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG14C0tdKS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s34nwhb9r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_l-p1bke"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uj0zmkb-w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="atcmkbu4x"/></g></mask><rect mask="url(#SVG14C0tdKS)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:text-pen-filled",
	});
}

export default Component;
