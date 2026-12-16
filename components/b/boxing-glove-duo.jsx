import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hfdig7b0e.css';
import '../../css/a/abs7q3r7t.css';
import '../../css/i/ixr6mvb1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hfdig7b0e"/><path class="abs7q3r7t wm-a"/><path class="ixr6mvb1w"/></g>`,
		"fallback": "withicons:boxing-glove-duo",
	});
}

export default Component;
