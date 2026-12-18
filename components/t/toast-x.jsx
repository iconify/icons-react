import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l97hzrb6w.css';
import '../../css/s/srrnr5zyi.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l97hzrb6w"/><circle class="srrnr5zyi"/><line x1="11.5" x2="18" y1="10.25" y2="10.25"/><path class="rzpg6dbgo"/></g>`,
		"fallback": "nodo:toast-x",
	});
}

export default Component;
