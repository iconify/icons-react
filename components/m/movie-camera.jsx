import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k4h0en3ea.css';
import '../../css/q/q0h88ubjs.css';
import '../../css/l/l-_od8b0l.css';
import '../../css/l/l04l4iqam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="k4h0en3ea"/><path class="q0h88ubjs"/><circle class="l-_od8b0l"/><circle class="l04l4iqam"/></g>`,
		"fallback": "nodo:movie-camera",
	});
}

export default Component;
