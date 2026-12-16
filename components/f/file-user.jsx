import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/b/bd4sh8bzu.css';
import '../../css/t/t6dq3db4l.css';
import '../../css/h/h_sb7fp5t.css';
import '../../css/q/qy5wppb0j.css';
import '../../css/l/l3to4n-9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="bd4sh8bzu"/><path class="t6dq3db4l"/><path class="h_sb7fp5t"/><path class="qy5wppb0j"/><path class="l3to4n-9g"/></g>`,
		"fallback": "withicons-retro:file-user",
	});
}

export default Component;
