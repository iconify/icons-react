import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ijq_2rbbp.css';
import '../../css/j/j2p15dbda.css';
import '../../css/w/wtnr1t2-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ijq_2rbbp"/><path class="j2p15dbda"/><line x1="15" x2="18" y1="8.5" y2="8.5"/><line x1="15" x2="17" y1="12.5" y2="12.5"/><path class="wtnr1t2-w"/><line x1="12" x2="12" y1="17.5" y2="21"/></g>`,
		"fallback": "nodo:weather-station",
	});
}

export default Component;
