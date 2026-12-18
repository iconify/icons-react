import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aj_lxir8y.css';
import '../../css/x/xvcpklb8n.css';
import '../../css/p/pmlmm1bzs.css';
import '../../css/p/pq4vcs1ul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aj_lxir8y"/><path class="xvcpklb8n"/><rect class="pmlmm1bzs"/><rect class="pq4vcs1ul"/></g>`,
		"fallback": "nodo:pipe",
	});
}

export default Component;
