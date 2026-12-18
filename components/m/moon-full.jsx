import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/r/rr3xk-kui.css';
import '../../css/a/aliik7bql.css';
import '../../css/n/nrl5sv50k.css';
import '../../css/k/k2g_izbjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="rr3xk-kui"/><circle class="aliik7bql"/><circle class="nrl5sv50k"/><circle class="k2g_izbjq"/></g>`,
		"fallback": "nodo:moon-full",
	});
}

export default Component;
