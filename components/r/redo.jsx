import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l23i30bhv.css';
import '../../css/r/r5784my5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l23i30bhv"/><path class="r5784my5b"/></g>`,
		"fallback": "nodo:redo",
	});
}

export default Component;
