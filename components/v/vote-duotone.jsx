import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xly85_bbb.css';
import '../../css/x/xm7r9_b9y.css';
import '../../css/b/beu8enohc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xly85_bbb"/><path class="xm7r9_b9y"/><path class="xly85_bbb"/><path class="beu8enohc"/></g>`,
		"fallback": "kineticons:vote-duotone",
	});
}

export default Component;
