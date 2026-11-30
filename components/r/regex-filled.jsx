import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/uh50vxqir.css';
import '../../css/u/uybf15bvr.css';
import '../../css/l/lj2k-1b1y.css';
import '../../css/z/ztylmzb6e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGusnSFepw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uh50vxqir"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uybf15bvr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lj2k-1b1y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ztylmzb6e"/></g></mask><rect mask="url(#SVGusnSFepw)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:regex-filled",
	});
}

export default Component;
