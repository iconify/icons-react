import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvbcp5b5z.css';
import '../../css/g/g_ktj4b5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bvbcp5b5z"/><path class="g_ktj4b5c"/></g>`,
		"fallback": "nodo:awareness-ribbon",
	});
}

export default Component;
