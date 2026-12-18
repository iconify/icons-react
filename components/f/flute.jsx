import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t34_rx7uv.css';
import '../../css/y/yae8edrei.css';
import '../../css/c/cnbbt_uvc.css';
import '../../css/c/cwvp000lf.css';
import '../../css/q/qk9p_eb_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t34_rx7uv"/><circle class="yae8edrei"/><circle class="cnbbt_uvc"/><circle class="cwvp000lf"/><circle class="qk9p_eb_k"/></g>`,
		"fallback": "nodo:flute",
	});
}

export default Component;
