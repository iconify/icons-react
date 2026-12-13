import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d6z3q3bcq.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ahsyftbsq.css';
import '../../css/u/u5rraebdk.css';
import '../../css/b/b2pk7gpkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d6z3q3bcq secondary"/><g class="dt0cm9dhy primary"><path class="ahsyftbsq"/><path class="u5rraebdk"/><path class="b2pk7gpkg"/></g>`,
		"fallback": "iconaut:midjourney-duo",
	});
}

export default Component;
