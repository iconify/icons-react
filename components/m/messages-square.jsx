import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/umwxzj-lt.css';
import '../../css/r/r5zv38bsq.css';
import '../../css/w/w622frepn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="umwxzj-lt wm-k"/><path class="r5zv38bsq wm-a"/><path class="w622frepn wm-k"/></g>`,
		"fallback": "withicons-bauhaus:messages-square",
	});
}

export default Component;
