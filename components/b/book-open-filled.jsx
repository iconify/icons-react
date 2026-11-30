import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jux51jbtq.css';
import '../../css/q/qgchft02e.css';
import '../../css/t/tnkd1mbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGGlNUne6v" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jux51jbtq"/></mask><g mask="url(#SVGGlNUne6v)"><path class="qgchft02e"/><path class="tnkd1mbmj"/></g></g>`,
		"fallback": "kineticons:book-open-filled",
	});
}

export default Component;
