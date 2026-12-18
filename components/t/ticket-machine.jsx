import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';
import '../../css/y/yqjkuqb7d.css';
import '../../css/j/ja7dg5bjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nh234736g"/><rect class="yqjkuqb7d"/><line x1="8.5" x2="15.5" y1="14.25" y2="14.25"/><path class="ja7dg5bjc"/></g>`,
		"fallback": "nodo:ticket-machine",
	});
}

export default Component;
