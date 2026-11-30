import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k-3ng_syv.css';
import '../../css/p/pig1ome-o.css';
import '../../css/c/cbe2i_bnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k-3ng_syv"/><path class="pig1ome-o"/><path class="cbe2i_bnv"/></g>`,
		"fallback": "kineticons:cloud-check-duotone",
	});
}

export default Component;
