import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/alqqm9btc.css';
import '../../css/q/qdfs77brx.css';
import '../../css/g/gitdk9bqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="alqqm9btc"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><rect class="qdfs77brx"/><path class="gitdk9bqy"/></g>`,
		"fallback": "nodo:calendar-video",
	});
}

export default Component;
