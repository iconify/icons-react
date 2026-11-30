import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kg7g8dkpg.css';
import '../../css/z/zc6l52rnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kg7g8dkpg"/><path class="zc6l52rnt"/><path class="kg7g8dkpg"/></g>`,
		"fallback": "kineticons:torus-duotone",
	});
}

export default Component;
