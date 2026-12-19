import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wa6rl_b4v.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/njgx3qbqb.css';
import '../../css/b/b349loblx.css';
import '../../css/t/tmkq7we4y.css';
import '../../css/j/jqzu7ub6c.css';
import '../../css/o/o4zxkbbhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary wa6rl_b4v"/><g class="dt0cm9dhy primary"><path class="njgx3qbqb"/><path class="b349loblx"/><path class="tmkq7we4y"/><path class="jqzu7ub6c"/><path class="o4zxkbbhh"/></g>`,
		"fallback": "iconaut:screen-awareness-duo",
	});
}

export default Component;
