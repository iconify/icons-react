import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rp5wolgug.css';
import '../../css/b/b2s1_ti_v.css';
import '../../css/b/b3ltdsnmg.css';
import '../../css/d/dxymttntu.css';
import '../../css/x/x64w0obso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rp5wolgug"/><path class="b2s1_ti_v"/><path class="b3ltdsnmg"/><path class="dxymttntu"/><path class="x64w0obso"/></g>`,
		"fallback": "kineticons:align-horizontal-justify-center-filled",
	});
}

export default Component;
