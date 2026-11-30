import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/z_p3x2zgp.css';
import '../../css/j/j5eiwpfqp.css';
import '../../css/f/fv3ye0buw.css';
import '../../css/t/tdkluy51h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGKvk6kwvE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="z_p3x2zgp"/></mask><g mask="url(#SVGKvk6kwvE)"><path class="j5eiwpfqp"/></g><path class="fv3ye0buw"/><path class="tdkluy51h"/></g>`,
		"fallback": "kineticons:flask-filled",
	});
}

export default Component;
