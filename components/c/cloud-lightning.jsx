import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k9etn_bwh.css';
import '../../css/v/vfymp0u_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k9etn_bwh"/><path class="vfymp0u_c"/></g>`,
		"fallback": "nodo:cloud-lightning",
	});
}

export default Component;
