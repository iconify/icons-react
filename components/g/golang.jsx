import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yxgzkvbfi.css';
import '../../css/e/eveftkbnj.css';
import '../../css/h/hlx9m6bdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yxgzkvbfi"/><path class="eveftkbnj"/><path class="hlx9m6bdg"/></g>`,
		"fallback": "iconaut:golang",
	});
}

export default Component;
