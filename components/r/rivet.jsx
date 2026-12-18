import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/siifmsbln.css';
import '../../css/z/zx_-vd_qo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="3" y2="9"/><rect class="siifmsbln"/><path class="zx_-vd_qo"/></g>`,
		"fallback": "nodo:rivet",
	});
}

export default Component;
