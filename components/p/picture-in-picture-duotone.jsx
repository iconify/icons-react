import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eg58kcn8b.css';
import '../../css/h/h05vz1bgi.css';
import '../../css/j/jq-brsbev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eg58kcn8b"/><path class="h05vz1bgi"/><path class="jq-brsbev"/><path class="h05vz1bgi"/></g>`,
		"fallback": "kineticons:picture-in-picture-duotone",
	});
}

export default Component;
