import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r02niacry.css';
import '../../css/a/ah0u0dwqu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r02niacry"/><rect class="ah0u0dwqu"/><line x1="5" x2="8" y1="5" y2="8"/><line x1="19" x2="16" y1="5" y2="8"/><line x1="19" x2="16" y1="19" y2="16"/><line x1="5" x2="8" y1="19" y2="16"/></g>`,
		"fallback": "nodo:bevel",
	});
}

export default Component;
