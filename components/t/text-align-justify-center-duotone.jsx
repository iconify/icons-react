import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z14bigyem.css';
import '../../css/w/wtr2s9btk.css';
import '../../css/d/d4v0inbdu.css';
import '../../css/k/k6nj2fbya.css';
import '../../css/a/ae-e09b3w.css';
import '../../css/w/wuk2mlziz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z14bigyem"/><path class="wtr2s9btk"/><path class="d4v0inbdu"/><path class="k6nj2fbya"/><path class="ae-e09b3w"/><path class="wuk2mlziz"/></g>`,
		"fallback": "kineticons:text-align-justify-center-duotone",
	});
}

export default Component;
