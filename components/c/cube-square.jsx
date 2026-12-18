import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/d/dheh7abnx.css';
import '../../css/y/y5phrqh3t.css';
import '../../css/e/e63zdlbqa.css';
import '../../css/p/p7i_jjjxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="dheh7abnx"/><path class="y5phrqh3t"/><path class="e63zdlbqa"/><path class="p7i_jjjxh"/></g>`,
		"fallback": "biskit:cube-square",
	});
}

export default Component;
