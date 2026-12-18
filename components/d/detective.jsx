import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_39gvwpm.css';
import '../../css/t/ter-71ure.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z_39gvwpm"/><path class="ter-71ure"/></g>`,
		"fallback": "nodo:detective",
	});
}

export default Component;
