import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ayyi8ocjm.css';
import '../../css/f/fh5mj4u8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ayyi8ocjm"/><path class="fh5mj4u8q"/>`,
		"fallback": "pikaicons:log-out-right-solid",
	});
}

export default Component;
