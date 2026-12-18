import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cpat4-nfy.css';
import '../../css/p/pov9i39tx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cpat4-nfy"/><path class="pov9i39tx"/></g>`,
		"fallback": "nodo:guitar-pick",
	});
}

export default Component;
