import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/trkk-szlm.css';
import '../../css/x/xgx9nac6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="trkk-szlm wm-k"/><path class="wm-a xgx9nac6r"/></g>`,
		"fallback": "withicons:hotel-solid",
	});
}

export default Component;
