import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mx8haui6k.css';
import '../../css/y/yvz9c8brq.css';
import '../../css/i/ihkjtybdh.css';
import '../../css/u/u7aoll4do.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mx8haui6k"/><circle class="yvz9c8brq"/><circle class="ihkjtybdh"/><path class="u7aoll4do"/></g>`,
		"fallback": "nodo:pinball",
	});
}

export default Component;
