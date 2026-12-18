import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l21p1fb6q.css';
import '../../css/a/a7w_t4_cd.css';
import '../../css/x/x1kx72bwf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="7" x2="7" y1="10.5" y2="6.75"/><path class="l21p1fb6q"/><circle class="a7w_t4_cd"/><line x1="19.47" x2="20.18" y1="4.53" y2="3.82"/><line x1="19.47" x2="20.18" y1="9.47" y2="10.18"/><line x1="14.53" x2="13.82" y1="9.47" y2="10.18"/><line x1="14.53" x2="13.82" y1="4.53" y2="3.82"/><path class="x1kx72bwf"/><line x1="3.5" x2="6.5" y1="20.5" y2="17.5"/><line x1="17" x2="17" y1="13.5" y2="20.5"/><line x1="13.97" x2="20.03" y1="15.25" y2="18.75"/><line x1="13.97" x2="20.03" y1="18.75" y2="15.25"/></g>`,
		"fallback": "nodo:seasons",
	});
}

export default Component;
