import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mptcd8b5i.css';
import '../../css/j/jncxi5hdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mptcd8b5i"/><path class="jncxi5hdb"/></g>`,
		"fallback": "kineticons:airplay",
	});
}

export default Component;
