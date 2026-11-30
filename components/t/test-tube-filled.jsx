import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/oq5zb4b0v.css';
import '../../css/t/tdkluy51h.css';
import '../../css/e/egbb448cf.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG1cRllbHC" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oq5zb4b0v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tdkluy51h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="egbb448cf"/></g></mask><rect mask="url(#SVG1cRllbHC)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:test-tube-filled",
	});
}

export default Component;
