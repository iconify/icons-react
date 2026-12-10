import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qbpoasb9y.css';
import '../../css/z/zivxq5eyl.css';
import '../../css/e/e2drd0eqp.css';
import '../../css/t/tz3x89bag.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qbpoasb9y"/><path class="zivxq5eyl"/><path class="e2drd0eqp"/><path class="tz3x89bag"/></g>`,
		"fallback": "flag:er-4x3",
	});
}

export default Component;
