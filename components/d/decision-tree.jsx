import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lcgkaac9w.css';
import '../../css/k/kv915tb6j.css';
import '../../css/t/t4mn2jbsa.css';
import '../../css/r/rqdbhfbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lcgkaac9w"/><line x1="12" x2="12" y1="9" y2="11.5"/><path class="kv915tb6j"/><circle class="t4mn2jbsa"/><circle class="rqdbhfbgo"/></g>`,
		"fallback": "nodo:decision-tree",
	});
}

export default Component;
