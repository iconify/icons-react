import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1p3fu2aj.css';
import '../../css/m/m6s_pvbhs.css';
import '../../css/x/xr83fdcmc.css';
import '../../css/q/qezjhtb2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i1p3fu2aj"/><line x1="3.5" x2="20.5" y1="7" y2="7"/><path class="m6s_pvbhs"/><path class="xr83fdcmc"/><path class="qezjhtb2k"/></g>`,
		"fallback": "nodo:recycle-bin",
	});
}

export default Component;
