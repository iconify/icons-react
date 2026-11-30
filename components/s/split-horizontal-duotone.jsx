import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dsu9tz82r.css';
import '../../css/h/h8at-9bec.css';
import '../../css/u/uo9ay9mnl.css';
import '../../css/x/x64w0obso.css';
import '../../css/a/a6rtahbog.css';
import '../../css/q/qjib61blw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dsu9tz82r"/><path class="h8at-9bec"/><path class="uo9ay9mnl"/><path class="x64w0obso"/><path class="a6rtahbog"/><path class="qjib61blw"/></g>`,
		"fallback": "kineticons:split-horizontal-duotone",
	});
}

export default Component;
