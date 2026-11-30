import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/v-k_hsebp.css';
import '../../css/a/azvjj3f1b.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG8etgZMPe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v-k_hsebp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="azvjj3f1b"/></g></mask><rect mask="url(#SVG8etgZMPe)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:corner-left-down-filled",
	});
}

export default Component;
