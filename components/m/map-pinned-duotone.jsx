import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cwr3bm00y.css';
import '../../css/l/lxcvytbme.css';
import '../../css/o/ogahqnwjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cwr3bm00y"/><path class="cwr3bm00y"/><path class="lxcvytbme"/><path class="ogahqnwjw"/></g>`,
		"fallback": "kineticons:map-pinned-duotone",
	});
}

export default Component;
