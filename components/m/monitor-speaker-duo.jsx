import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zr4dofl9t.css';
import '../../css/j/je5a97bfh.css';
import '../../css/r/r1w9tmb9q.css';
import '../../css/d/d5w1s-bdq.css';
import '../../css/m/myo0c5ecm.css';
import '../../css/f/f-k5oeq-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zr4dofl9t"/><path class="je5a97bfh wm-s"/><path class="r1w9tmb9q wm-s"/><path class="d5w1s-bdq wm-s"/><path class="myo0c5ecm"/><path class="f-k5oeq-j wm-a"/></g>`,
		"fallback": "withicons:monitor-speaker-duo",
	});
}

export default Component;
