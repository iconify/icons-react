import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/mxk5rxb3z.css';
import '../../css/t/tuefr9bkx.css';
import '../../css/n/nrmcj5bmq.css';
import '../../css/c/cisce_ggv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGXGQ7idcG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mxk5rxb3z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tuefr9bkx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nrmcj5bmq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cisce_ggv"/></g></mask><rect mask="url(#SVGXGQ7idcG)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:letters-filled",
	});
}

export default Component;
