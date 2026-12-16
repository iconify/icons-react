import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zostl6b6t.css';
import '../../css/c/c-0ehfx3e.css';
import '../../css/k/kxxc-zbyw.css';
import '../../css/s/s4w3z5r6k.css';
import '../../css/e/eixjvcttl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zostl6b6t"/><path class="c-0ehfx3e"/><path class="kxxc-zbyw wm-a"/><path class="s4w3z5r6k wm-a"/><path class="eixjvcttl wm-a"/></g>`,
		"fallback": "withicons:cricket-duo",
	});
}

export default Component;
