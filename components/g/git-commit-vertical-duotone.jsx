import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/fnf6pdbdu.css';
import '../../css/l/l7tz4wtzp.css';
import '../../css/e/e2nq-yvbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="fnf6pdbdu"/><path class="l7tz4wtzp"/><path class="e2nq-yvbg"/></g>`,
		"fallback": "kineticons:git-commit-vertical-duotone",
	});
}

export default Component;
