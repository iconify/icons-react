import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d_9fjg01t.css';
import '../../css/p/p8uoj-3ty.css';
import '../../css/r/rdhspmbwj.css';
import '../../css/m/mwot7rcng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d_9fjg01t wm-k"/><circle class="p8uoj-3ty"/><path class="rdhspmbwj wm-k"/><path class="mwot7rcng wm-a"/></g>`,
		"fallback": "withicons:squirrel",
	});
}

export default Component;
