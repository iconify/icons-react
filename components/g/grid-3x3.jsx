import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jh-d33clr.css';
import '../../css/z/z_4wyqbff.css';
import '../../css/x/x6n9tobcr.css';
import '../../css/k/k2207_b6q.css';
import '../../css/g/gaynqtcvf.css';
import '../../css/l/l-r6hqhel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="jh-d33clr wm-shadow"/><path class="z_4wyqbff"/><path class="x6n9tobcr"/><path class="k2207_b6q"/><path class="gaynqtcvf"/><path class="l-r6hqhel"/></g>`,
		"fallback": "withicons-retro:grid-3x3",
	});
}

export default Component;
