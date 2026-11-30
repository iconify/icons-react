import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rbb2tvp0r.css';
import '../../css/e/e4h2lfjsm.css';
import '../../css/s/s9bn8gpwl.css';
import '../../css/x/xc65j5c7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rbb2tvp0r"/><path class="e4h2lfjsm"/><path class="s9bn8gpwl"/><path class="xc65j5c7r"/></g>`,
		"fallback": "kineticons:tag-x",
	});
}

export default Component;
