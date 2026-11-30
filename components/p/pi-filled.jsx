import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jyu57bibx.css';
import '../../css/d/d-hizkyos.css';
import '../../css/k/k9t1wbbrs.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGEh2Ckeny" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jyu57bibx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d-hizkyos"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k9t1wbbrs"/></g></mask><rect mask="url(#SVGEh2Ckeny)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:pi-filled",
	});
}

export default Component;
