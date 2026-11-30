import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kqw93-bet.css';
import '../../css/a/ag7153v2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kqw93-bet"/><path class="ag7153v2r"/><path class="kqw93-bet"/></g>`,
		"fallback": "kineticons:egg-fried-duotone",
	});
}

export default Component;
