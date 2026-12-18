import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nsihuibza.css';
import '../../css/f/f5nth0vqn.css';
import '../../css/r/r0-9-kben.css';
import '../../css/c/ck_mnvb2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nsihuibza"/><line x1="2.5" x2="11.25" y1="17" y2="17"/><rect class="f5nth0vqn"/><circle class="r0-9-kben"/><circle class="ck_mnvb2a"/></g>`,
		"fallback": "nodo:active-sessions",
	});
}

export default Component;
