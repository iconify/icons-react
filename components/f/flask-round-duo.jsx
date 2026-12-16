import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bj2n78bfa.css';
import '../../css/f/f6qq51jnz.css';
import '../../css/s/sdswpzb7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bj2n78bfa"/><path class="f6qq51jnz wm-a"/><path class="sdswpzb7r"/></g>`,
		"fallback": "withicons:flask-round-duo",
	});
}

export default Component;
