import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lua71hbvz.css';
import '../../css/k/k_1q3lbje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lua71hbvz"/><path class="lua71hbvz"/><path class="k_1q3lbje"/></g>`,
		"fallback": "kineticons:send-plane-duotone",
	});
}

export default Component;
