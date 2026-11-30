import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/c/c-is5pb0b.css';
import '../../css/x/x9ahn40kq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="n1xnc4fyw"/><path class="c-is5pb0b"/><path class="x9ahn40kq"/></g>`,
		"fallback": "kineticons:disc-2-duotone",
	});
}

export default Component;
