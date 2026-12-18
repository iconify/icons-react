import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zkd-wp7fp.css';
import '../../css/p/pkkkacp_l.css';
import '../../css/v/vxhxllb6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zkd-wp7fp"/><path class="pkkkacp_l"/><line x1="17" x2="15.5" y1="3.5" y2="11.5"/><path class="vxhxllb6f"/></g>`,
		"fallback": "nodo:sandbox",
	});
}

export default Component;
