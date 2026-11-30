import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/x/xlh9svbyw.css';
import '../../css/x/xug_ioboh.css';
import '../../css/v/v4ir8qg5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="xlh9svbyw"/><path class="xug_ioboh"/><path class="v4ir8qg5h"/></g>`,
		"fallback": "kineticons:square-arrow-up-right-enter-duotone",
	});
}

export default Component;
