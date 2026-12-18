import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oasw2wcli.css';
import '../../css/v/vk_bfgfrb.css';
import '../../css/x/x5plufbpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oasw2wcli"/><line x1="12" x2="12" y1="8.5" y2="11"/><path class="vk_bfgfrb"/><rect class="x5plufbpg"/></g>`,
		"fallback": "nodo:kitchen-scale",
	});
}

export default Component;
