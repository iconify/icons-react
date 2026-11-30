import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/rbf51t9dj.css';
import '../../css/a/ai7q5m0yy.css';
import '../../css/d/deerzsbja.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG8TS6qcxW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rbf51t9dj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ai7q5m0yy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="deerzsbja"/></g></mask><rect mask="url(#SVG8TS6qcxW)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-down-to-dot-filled",
	});
}

export default Component;
