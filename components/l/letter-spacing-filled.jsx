import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/qjavnub5p.css';
import '../../css/f/fhbl5kbmk.css';
import '../../css/u/uw5kuce7r.css';
import '../../css/q/qjv88ob2e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGttkR6beO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qjavnub5p"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fhbl5kbmk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uw5kuce7r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qjv88ob2e"/></g></mask><rect mask="url(#SVGttkR6beO)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:letter-spacing-filled",
	});
}

export default Component;
