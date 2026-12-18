import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9-7-8-2z.css';
import '../../css/q/qparmibsf.css';
import '../../css/u/u640kac1e.css';
import '../../css/c/ccs1kmb8v.css';
import '../../css/g/gw7frccqd.css';
import '../../css/w/wbgsvczqr.css';
import '../../css/s/spg0v5bid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="e9-7-8-2z"/><circle class="qparmibsf"/><circle class="u640kac1e"/><circle class="ccs1kmb8v"/><circle class="gw7frccqd"/><circle class="wbgsvczqr"/><path class="spg0v5bid"/></g>`,
		"fallback": "nodo:binary-tree",
	});
}

export default Component;
