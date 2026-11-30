import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2dvy5bdn.css';
import '../../css/z/zmuljubko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c2dvy5bdn"/><path class="c2dvy5bdn"/><path class="zmuljubko"/></g>`,
		"fallback": "kineticons:sticky-note-duotone",
	});
}

export default Component;
