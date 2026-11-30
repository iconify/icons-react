import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ux5rtfbwg.css';
import '../../css/s/s1ogurb9i.css';
import '../../css/b/bofsztbjw.css';
import '../../css/h/h5ljs8bra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ux5rtfbwg"/><path class="ux5rtfbwg"/><path class="s1ogurb9i"/><path class="bofsztbjw"/><path class="h5ljs8bra"/></g>`,
		"fallback": "kineticons:sparkles-stars-duotone",
	});
}

export default Component;
