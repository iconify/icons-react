import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sovm8ibpp.css';
import '../../css/d/d7a_ede9h.css';
import '../../css/g/gtklzcyuo.css';
import '../../css/e/e4mo_8b_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sovm8ibpp"/><path class="d7a_ede9h"/><path class="gtklzcyuo"/><path class="e4mo_8b_s"/></g>`,
		"fallback": "kineticons:gallery-vertical-filled",
	});
}

export default Component;
