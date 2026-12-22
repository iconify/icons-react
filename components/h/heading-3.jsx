import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bq7pcobdx.css';
import '../../css/o/olq8jsd5q.css';
import '../../css/d/djcsn3ntq.css';
import '../../css/p/pj_4rgb8m.css';
import '../../css/j/j3eaoac-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="bq7pcobdx"/><path class="olq8jsd5q"/><path class="djcsn3ntq"/><path class="pj_4rgb8m"/><path class="j3eaoac-s"/></g>`,
		"fallback": "matita:heading-3",
	});
}

export default Component;
