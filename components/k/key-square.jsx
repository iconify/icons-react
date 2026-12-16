import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/v2_tgfzxt.css';
import '../../css/a/akzz718pj.css';
import '../../css/y/y1_cjqb2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="v2_tgfzxt"/><path class="akzz718pj"/><path class="y1_cjqb2z"/></g>`,
		"fallback": "withicons-bauhaus:key-square",
	});
}

export default Component;
