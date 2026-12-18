import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f-c64gb5k.css';
import '../../css/a/artlr2bsq.css';
import '../../css/r/rfrrxvbhp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f-c64gb5k"/><path class="artlr2bsq"/><circle class="rfrrxvbhp"/></g>`,
		"fallback": "nodo:baseball-field",
	});
}

export default Component;
