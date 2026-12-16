import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l9gg5njwy.css';
import '../../css/g/g6n7ww_xe.css';
import '../../css/k/kqo6j2bru.css';
import '../../css/k/k65i0s3aa.css';
import '../../css/c/c-f1_skjs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="l9gg5njwy wm-shadow"/><path class="g6n7ww_xe"/><path class="kqo6j2bru"/><path class="k65i0s3aa"/><path class="c-f1_skjs"/></g>`,
		"fallback": "withicons-retro:panel-left",
	});
}

export default Component;
