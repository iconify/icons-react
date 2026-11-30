import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jfftavcha.css';
import '../../css/i/iw9_wzq9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jfftavcha"/><path class="iw9_wzq9h"/></g>`,
		"fallback": "kineticons:bold-duotone",
	});
}

export default Component;
