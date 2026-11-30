import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y8-kqacwa.css';
import '../../css/j/jyj8uubcd.css';
import '../../css/a/ax6933v7l.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y8-kqacwa"/><path class="jyj8uubcd"/><path class="ax6933v7l"/><path class="h5aasnoaq"/></g>`,
		"fallback": "kineticons:navigation-2-off-duotone",
	});
}

export default Component;
