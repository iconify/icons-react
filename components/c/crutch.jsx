import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ag5vx43gt.css';
import '../../css/k/kagmyrbpe.css';
import '../../css/q/q_xww8b1m.css';
import '../../css/s/sg1xoz30q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ag5vx43gt wm-k"/><path class="kagmyrbpe wm-a"/><path class="q_xww8b1m wm-k"/><path class="sg1xoz30q"/></g>`,
		"fallback": "withicons-bauhaus:crutch",
	});
}

export default Component;
