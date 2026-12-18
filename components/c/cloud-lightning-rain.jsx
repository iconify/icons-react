import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qcgcyleov.css';
import '../../css/v/vfymp0u_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qcgcyleov"/><path class="vfymp0u_c"/><line x1="7.25" x2="6.25" y1="17.5" y2="20.5"/><line x1="17.75" x2="16.75" y1="17.5" y2="20.5"/></g>`,
		"fallback": "nodo:cloud-lightning-rain",
	});
}

export default Component;
