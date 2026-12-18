import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lxx9n6h1a.css';
import '../../css/x/xr-tb39_u.css';
import '../../css/x/xriyyfb-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lxx9n6h1a"/><path class="xr-tb39_u"/><circle class="xriyyfb-n"/></g>`,
		"fallback": "nodo:undo-dot",
	});
}

export default Component;
