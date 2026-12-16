import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/aoj60cbyb.css';
import '../../css/e/ew_-dyn4i.css';
import '../../css/b/b572__8fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="aoj60cbyb wm-k"/><path class="ew_-dyn4i wm-a"/><path class="b572__8fz wm-deco"/></g>`,
		"fallback": "withicons-kawaii:swap",
	});
}

export default Component;
