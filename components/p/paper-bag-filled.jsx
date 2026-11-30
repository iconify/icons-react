import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vf0k1cbcs.css';
import '../../css/v/vjlwd2byl.css';
import '../../css/z/z2lxf4pjg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vf0k1cbcs"/><path class="vjlwd2byl"/><path class="z2lxf4pjg"/></g>`,
		"fallback": "kineticons:paper-bag-filled",
	});
}

export default Component;
