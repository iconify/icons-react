import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qx98-ihln.css';
import '../../css/k/kbb9txk3y.css';
import '../../css/j/j0p-ai9un.css';
import '../../css/t/tapy__bhg.css';
import '../../css/j/j21xooo1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qx98-ihln"/><circle class="kbb9txk3y"/><path class="j0p-ai9un"/><circle class="tapy__bhg"/><path class="j21xooo1k"/></g>`,
		"fallback": "nodo:selfie",
	});
}

export default Component;
