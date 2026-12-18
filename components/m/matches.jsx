import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h9b9_8xhu.css';
import '../../css/j/jbe9_bson.css';
import '../../css/o/o1ggl3b3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.25" x2="6.8" y1="20.5" y2="16.95"/><path class="h9b9_8xhu"/><line x1="11.25" x2="14.8" y1="20.5" y2="16.95"/><path class="jbe9_bson"/><path class="o1ggl3b3i"/></g>`,
		"fallback": "nodo:matches",
	});
}

export default Component;
