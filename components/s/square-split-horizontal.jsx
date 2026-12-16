import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b8qbskj2g.css';
import '../../css/n/n2d2hnbmp.css';
import '../../css/b/b59cmjf7l.css';
import '../../css/g/g4lveqbwr.css';
import '../../css/x/xa7p_6b6r.css';
import '../../css/c/cg84vdbyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b8qbskj2g wm-shadow"/><path class="n2d2hnbmp"/><path class="b59cmjf7l"/><path class="g4lveqbwr"/><path class="xa7p_6b6r"/><path class="cg84vdbyy"/></g>`,
		"fallback": "withicons-retro:square-split-horizontal",
	});
}

export default Component;
