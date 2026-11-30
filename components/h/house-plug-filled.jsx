import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/ylrmp3b-l.css';
import '../../css/f/f1t2ze0jc.css';
import '../../css/o/o6jfyzpxm.css';
import '../../css/f/fz04ghbpm.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4Rhaxenp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ylrmp3b-l"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f1t2ze0jc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="o6jfyzpxm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fz04ghbpm"/></g></mask><rect mask="url(#SVG4Rhaxenp)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:house-plug-filled",
	});
}

export default Component;
