import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjftcgbyn.css';
import '../../css/r/r6c7-5biu.css';
import '../../css/c/c9qji7byt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vjftcgbyn"/><path class="r6c7-5biu"/><line x1="6.48" x2="6.48" y1="14.59" y2="19.25"/><line x1="11.11" x2="11.11" y1="15.49" y2="19.25"/><circle class="c9qji7byt"/></g>`,
		"fallback": "nodo:sheep",
	});
}

export default Component;
