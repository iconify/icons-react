import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xfrmtx7cx.css';
import '../../css/r/riee92bcr.css';
import '../../css/q/qoogxpb_o.css';
import '../../css/e/elyw8zbeq.css';
import '../../css/t/tnwjwpd9h.css';
import '../../css/o/onif7626i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xfrmtx7cx"/><path class="riee92bcr"/><rect class="qoogxpb_o"/><circle class="elyw8zbeq"/><circle class="tnwjwpd9h"/><circle class="onif7626i"/></g>`,
		"fallback": "nodo:mattress",
	});
}

export default Component;
