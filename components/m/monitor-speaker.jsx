import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/myo0c5ecm.css';
import '../../css/f/f-k5oeq-j.css';
import '../../css/r/r1w9tmb9q.css';
import '../../css/d/d5w1s-bdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="myo0c5ecm"/><path class="f-k5oeq-j wm-a"/><path class="r1w9tmb9q wm-s"/><path class="d5w1s-bdq wm-s"/></g>`,
		"fallback": "withicons:monitor-speaker",
	});
}

export default Component;
