import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kdhzq9elx.css';
import '../../css/m/mp8c70bvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kdhzq9elx"/><path class="kdhzq9elx"/><path class="mp8c70bvl"/></g>`,
		"fallback": "kineticons:folder-dot-duotone",
	});
}

export default Component;
