import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u3wc18pxd.css';
import '../../css/l/lcby72bvt.css';
import '../../css/n/nyt_fyb7d.css';
import '../../css/n/n4s-tqbje.css';
import '../../css/m/m41vmnbto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="u3wc18pxd wm-shadow"/><path class="lcby72bvt"/><path class="nyt_fyb7d"/><path class="n4s-tqbje"/><path class="m41vmnbto wm-s"/></g>`,
		"fallback": "withicons-retro:whale",
	});
}

export default Component;
