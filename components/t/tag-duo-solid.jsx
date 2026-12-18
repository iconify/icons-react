import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b4odi06gn.css';
import '../../css/h/h4_y1qbfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b4odi06gn"/><path class="h4_y1qbfp"/>`,
		"fallback": "pikaicons:tag-duo-solid",
	});
}

export default Component;
