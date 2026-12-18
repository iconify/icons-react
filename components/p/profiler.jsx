import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b2s5w7bvz.css';
import '../../css/b/bjcxxfewu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="b2s5w7bvz"/><line x1="12" x2="12" y1="3.25" y2="6"/><line x1="10" x2="14" y1="3.25" y2="3.25"/><path class="bjcxxfewu"/></g>`,
		"fallback": "nodo:profiler",
	});
}

export default Component;
