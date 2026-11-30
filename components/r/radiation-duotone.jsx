import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e_29hit8n.css';
import '../../css/a/a129qk3eg.css';
import '../../css/w/wpoy4hbsa.css';
import '../../css/x/x9ahn40kq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e_29hit8n"/><path class="a129qk3eg"/><path class="wpoy4hbsa"/><path class="x9ahn40kq"/><path class="e_29hit8n"/><path class="a129qk3eg"/><path class="wpoy4hbsa"/></g>`,
		"fallback": "kineticons:radiation-duotone",
	});
}

export default Component;
