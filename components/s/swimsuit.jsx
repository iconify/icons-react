import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lr-253bvh.css';
import '../../css/u/u2wvrbc3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lr-253bvh"/><path class="u2wvrbc3f"/></g>`,
		"fallback": "nodo:swimsuit",
	});
}

export default Component;
