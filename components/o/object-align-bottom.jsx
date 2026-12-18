import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pi2yemryp.css';
import '../../css/d/dbpg63b8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="20.5" y2="20.5"/><rect class="pi2yemryp"/><rect class="dbpg63b8q"/></g>`,
		"fallback": "nodo:object-align-bottom",
	});
}

export default Component;
