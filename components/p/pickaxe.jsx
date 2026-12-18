import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ijs3r-83s.css';
import '../../css/b/bvhznob9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ijs3r-83s"/><path class="bvhznob9r"/></g>`,
		"fallback": "nodo:pickaxe",
	});
}

export default Component;
