import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gq1raib_s.css';
import '../../css/p/p1vjlgqdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gq1raib_s wm-k"/><path class="p1vjlgqdb wm-k"/></g>`,
		"fallback": "withicons:pretzel-duo",
	});
}

export default Component;
