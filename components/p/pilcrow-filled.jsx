import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/dnqz908jw.css';
import '../../css/e/ebqdv0b7e.css';
import '../../css/j/jmx652bhe.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCJsxZbAz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dnqz908jw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ebqdv0b7e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jmx652bhe"/></g></mask><rect mask="url(#SVGCJsxZbAz)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:pilcrow-filled",
	});
}

export default Component;
