import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/i/ik1h2l9ro.css';
import '../../css/m/mhfayk9ia.css';
import '../../css/e/epmxn1buz.css';
import '../../css/d/d2m-v9k-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="ik1h2l9ro"/></g><path class="mhfayk9ia"/><path class="epmxn1buz"/><path class="d2m-v9k-r"/></g>`,
		"fallback": "kineticons:file-braces-corner-filled",
	});
}

export default Component;
