import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-uxb4baq.css';
import '../../css/j/jph3tp9_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-uxb4baq"/><path class="jph3tp9_l"/><line x1="12" x2="12" y1="16.75" y2="21.25"/></g>`,
		"fallback": "nodo:stop-sign",
	});
}

export default Component;
