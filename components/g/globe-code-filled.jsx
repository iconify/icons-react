import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vxn7ohb5z.css';
import '../../css/l/lasdtybzg.css';
import '../../css/l/l2cottbay.css';
import '../../css/y/yv4uhyixz.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG8m8Tp6ZS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vxn7ohb5z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lasdtybzg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l2cottbay"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yv4uhyixz"/></g></mask><rect mask="url(#SVG8m8Tp6ZS)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:globe-code-filled",
	});
}

export default Component;
