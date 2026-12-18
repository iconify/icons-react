import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yr97y92it.css';
import '../../css/d/dw5bs-b0h.css';
import '../../css/d/djl_p_bue.css';
import '../../css/m/msui9nbbv.css';
import '../../css/c/cmuvpw52w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yr97y92it"/><rect class="dw5bs-b0h"/><path class="djl_p_bue"/><circle class="msui9nbbv"/><circle class="cmuvpw52w"/></g>`,
		"fallback": "nodo:handheld-console",
	});
}

export default Component;
