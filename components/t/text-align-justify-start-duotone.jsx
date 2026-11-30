import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z14bigyem.css';
import '../../css/w/wtr2s9btk.css';
import '../../css/b/bddn0mbiu.css';
import '../../css/k/k6nj2fbya.css';
import '../../css/a/ae-e09b3w.css';
import '../../css/u/uxy9sxbfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z14bigyem"/><path class="wtr2s9btk"/><path class="bddn0mbiu"/><path class="k6nj2fbya"/><path class="ae-e09b3w"/><path class="uxy9sxbfx"/></g>`,
		"fallback": "kineticons:text-align-justify-start-duotone",
	});
}

export default Component;
