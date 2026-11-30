import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/klak9v_5y.css';
import '../../css/e/eibnutbrp.css';
import '../../css/y/ygf6n4b0k.css';
import '../../css/p/p6b0179gf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="klak9v_5y"/><path class="eibnutbrp"/><path class="ygf6n4b0k"/><path class="p6b0179gf"/></g>`,
		"fallback": "kineticons:arrow-down-left-duotone",
	});
}

export default Component;
