import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e3qeu6e-l.css';
import '../../css/v/v50hgrbqv.css';
import '../../css/x/x3sflacnk.css';
import '../../css/a/a3r83ly1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e3qeu6e-l"/><path class="v50hgrbqv"/><path class="x3sflacnk"/><path class="a3r83ly1q"/></g>`,
		"fallback": "kineticons:lightbulb-duotone",
	});
}

export default Component;
