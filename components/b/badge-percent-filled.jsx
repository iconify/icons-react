import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j4nji6aay.css';
import '../../css/n/n3m4uqbpr.css';
import '../../css/s/st-1puchg.css';
import '../../css/a/a6154nbnf.css';
import '../../css/n/n8j4qgbdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG7BA7EbjQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j4nji6aay"/><path class="n3m4uqbpr"/><path class="st-1puchg"/></mask><g mask="url(#SVG7BA7EbjQ)"><path class="a6154nbnf"/><path class="n8j4qgbdl"/></g></g>`,
		"fallback": "kineticons:badge-percent-filled",
	});
}

export default Component;
