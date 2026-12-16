import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/dab77vzuq.css';
import '../../css/d/dr92n7whe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="dab77vzuq"/><path class="dr92n7whe"/></g>`,
		"fallback": "withicons-bauhaus:shoe",
	});
}

export default Component;
