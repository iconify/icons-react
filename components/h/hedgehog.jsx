import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_je8fmlv.css';
import '../../css/v/vxh9rxhki.css';
import '../../css/x/xanpn3b0p.css';
import '../../css/s/sey93sbvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u_je8fmlv"/><path class="vxh9rxhki"/><circle class="xanpn3b0p"/><path class="sey93sbvr"/></g>`,
		"fallback": "nodo:hedgehog",
	});
}

export default Component;
