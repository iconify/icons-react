import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pk3n2lbmz.css';
import '../../css/g/ga9xkbieh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pk3n2lbmz"/><path class="pk3n2lbmz"/><path class="ga9xkbieh"/></g>`,
		"fallback": "kineticons:pill-duotone",
	});
}

export default Component;
