import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/njmoq_b4w.css';
import '../../css/n/nvcjllbuw.css';
import '../../css/r/rlhjhybpa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="3" y1="12.5" y2="20.5"/><path class="njmoq_b4w"/><path class="nvcjllbuw"/><line x1="12.5" x2="12.5" y1="12.5" y2="8.5"/><path class="rlhjhybpa"/></g>`,
		"fallback": "nodo:hand-sprout",
	});
}

export default Component;
