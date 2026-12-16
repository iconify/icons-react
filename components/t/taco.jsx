import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/efmjq4r4a.css';
import '../../css/j/jfj4zmbrt.css';
import '../../css/a/advhy9boj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="efmjq4r4a"/><path class="jfj4zmbrt"/><path class="advhy9boj"/></g>`,
		"fallback": "withicons-bauhaus:taco",
	});
}

export default Component;
