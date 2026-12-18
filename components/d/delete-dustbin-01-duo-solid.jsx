import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ry9id9a-l.css';
import '../../css/o/oit9lybpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ry9id9a-l"/><path class="oit9lybpd"/>`,
		"fallback": "pikaicons:delete-dustbin-01-duo-solid",
	});
}

export default Component;
