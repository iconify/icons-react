import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wz2_wbbgo.css';
import '../../css/b/bg2tygroc.css';
import '../../css/y/y6e3kecwn.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGZom3bewU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wz2_wbbgo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bg2tygroc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y6e3kecwn"/></g></mask><rect mask="url(#SVGZom3bewU)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:bluetooth-searching-filled",
	});
}

export default Component;
