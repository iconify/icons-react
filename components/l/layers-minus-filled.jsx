import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y4gmi9b4w.css';
import '../../css/b/bchw283_g.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/u/u6wuh1xnt.css';
import '../../css/r/ry1pfrbvy.css';
import '../../css/i/ilkzfqb4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y4gmi9b4w"/><path class="bchw283_g"/><path class="fqc6w8b5l"/><path class="u6wuh1xnt"/><path class="ry1pfrbvy"/><path class="ilkzfqb4p"/></g>`,
		"fallback": "kineticons:layers-minus-filled",
	});
}

export default Component;
