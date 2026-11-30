import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vho3xwbtm.css';
import '../../css/w/w7yigxb1w.css';
import '../../css/o/ou7yjlb1b.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGXFBYncwT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vho3xwbtm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w7yigxb1w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ou7yjlb1b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/></g></mask><rect mask="url(#SVGXFBYncwT)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:pencil-off-filled",
	});
}

export default Component;
