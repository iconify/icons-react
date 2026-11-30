import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/n31ng1brf.css';
import '../../css/b/bgz-cjbhy.css';
import '../../css/m/mmjov906z.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGFnz3aeoo" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n31ng1brf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bgz-cjbhy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mmjov906z"/></g></mask><rect mask="url(#SVGFnz3aeoo)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:waves-vertical-filled",
	});
}

export default Component;
