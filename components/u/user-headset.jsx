import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lcfnqzkei.css';
import '../../css/c/c-q4xm1_w.css';
import '../../css/g/gcu9ho8wa.css';
import '../../css/i/i_22rcpnq.css';
import '../../css/k/klwtvgb0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="lcfnqzkei"/><path class="c-q4xm1_w"/><rect class="gcu9ho8wa"/><rect class="i_22rcpnq"/><path class="klwtvgb0g"/></g>`,
		"fallback": "nodo:user-headset",
	});
}

export default Component;
