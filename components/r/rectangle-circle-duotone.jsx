import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s2xh7utdb.css';
import '../../css/e/em7m-f5ww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s2xh7utdb"/><path class="em7m-f5ww"/><path class="s2xh7utdb"/><path class="em7m-f5ww"/></g>`,
		"fallback": "kineticons:rectangle-circle-duotone",
	});
}

export default Component;
