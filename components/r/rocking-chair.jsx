import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gqlfidw8u.css';
import '../../css/h/htjr5fxeu.css';
import '../../css/s/s6sfi_bju.css';
import '../../css/c/c1bl7sb4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gqlfidw8u"/><path class="htjr5fxeu"/><path class="s6sfi_bju"/><path class="c1bl7sb4b"/></g>`,
		"fallback": "kineticons:rocking-chair",
	});
}

export default Component;
