import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vdv4rbi6f.css';
import '../../css/v/vcl28wbqz.css';
import '../../css/i/ivc0p9bus.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqhQ7NdYr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vdv4rbi6f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vcl28wbqz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ivc0p9bus"/></g></mask><rect mask="url(#SVGqhQ7NdYr)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:nepali-rupee-filled",
	});
}

export default Component;
