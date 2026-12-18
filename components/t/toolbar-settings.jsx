import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/ptbm5obhd.css';
import '../../css/k/k54ucac-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ptbm5obhd"/><path class="k54ucac-m"/></g>`,
		"fallback": "nodo:toolbar-settings",
	});
}

export default Component;
