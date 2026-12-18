import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ait6-4riz.css';
import '../../css/i/i7n9xbcph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ait6-4riz"/><path class="i7n9xbcph"/></g>`,
		"fallback": "nodo:bell-pepper",
	});
}

export default Component;
