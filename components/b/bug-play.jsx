import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dgo6qrtcs.css';
import '../../css/r/r7ga2cbiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dgo6qrtcs"/><path class="r7ga2cbiv"/></g>`,
		"fallback": "nodo:bug-play",
	});
}

export default Component;
