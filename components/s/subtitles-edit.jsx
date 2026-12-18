import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7fi6eb_o.css';
import '../../css/t/t3iv4j_av.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q7fi6eb_o"/><line x1="6" x2="8" y1="12" y2="12"/><path class="t3iv4j_av"/></g>`,
		"fallback": "nodo:subtitles-edit",
	});
}

export default Component;
