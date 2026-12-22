import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/yjylwacjx.css';
import '../../css/j/jo54ovb7k.css';
import '../../css/u/uwoy0ibdo.css';
import '../../css/x/x8vpgqb1y.css';
import '../../css/j/j2lx8fbve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="yjylwacjx"/><path class="jo54ovb7k"/><path class="uwoy0ibdo"/><path class="x8vpgqb1y"/><path class="j2lx8fbve"/></g>`,
		"fallback": "matita:calendar-search",
	});
}

export default Component;
