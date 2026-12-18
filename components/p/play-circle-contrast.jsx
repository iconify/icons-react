import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oy3iymb7t.css';
import '../../css/o/ogaorabxp.css';
import '../../css/k/km0vy2g4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oy3iymb7t"/><path class="ogaorabxp"/><path class="km0vy2g4z"/>`,
		"fallback": "pikaicons:play-circle-contrast",
	});
}

export default Component;
