import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vf2ew6hnf.css';
import '../../css/o/os_024-qa.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGzhY0LeYm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vf2ew6hnf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="os_024-qa"/></g></mask><rect mask="url(#SVGzhY0LeYm)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chevrons-left-right-filled",
	});
}

export default Component;
