import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/j6x0qob9d.css';
import '../../css/l/lluuzub6g.css';
import '../../css/x/xgn8g_bte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="j6x0qob9d wm-k"/><path class="lluuzub6g"/><path class="wm-s xgn8g_bte"/></g>`,
		"fallback": "withicons-bauhaus:pencil-off",
	});
}

export default Component;
