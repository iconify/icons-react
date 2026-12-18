import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dx8o83bfs.css';
import '../../css/c/c70vv4bjr.css';
import '../../css/m/mgmelrbob.css';
import '../../css/e/e3ijufb_j.css';
import '../../css/l/lr6up4b9b.css';
import '../../css/g/gwot16bqd.css';
import '../../css/m/mpmgnz5bl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="dx8o83bfs"/><circle class="c70vv4bjr"/><circle class="mgmelrbob"/><circle class="e3ijufb_j"/><circle class="lr6up4b9b"/><circle class="gwot16bqd"/><path class="mpmgnz5bl"/></g>`,
		"fallback": "nodo:gearshift",
	});
}

export default Component;
