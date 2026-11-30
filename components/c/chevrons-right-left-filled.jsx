import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zyf91tbbk.css';
import '../../css/z/z5_hwhnru.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGHJNDDdTp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zyf91tbbk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z5_hwhnru"/></g></mask><rect mask="url(#SVGHJNDDdTp)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chevrons-right-left-filled",
	});
}

export default Component;
