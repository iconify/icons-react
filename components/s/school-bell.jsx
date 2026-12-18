import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jbu54bb5l.css';
import '../../css/v/vaozj0b5q.css';
import '../../css/i/ijmleut5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jbu54bb5l"/><rect class="vaozj0b5q"/><path class="ijmleut5h"/></g>`,
		"fallback": "nodo:school-bell",
	});
}

export default Component;
