import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cgehh7n9i.css';
import '../../css/g/g90qdmb3t.css';
import '../../css/y/y7q9racgb.css';
import '../../css/a/ant4uggmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="cgehh7n9i wm-k"/><path class="g90qdmb3t wm-a"/><path class="y7q9racgb"/><path class="ant4uggmr"/></g>`,
		"fallback": "withicons-bauhaus:pear",
	});
}

export default Component;
