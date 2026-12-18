import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r4qg4-hck.css';
import '../../css/a/amwsk3_we.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r4qg4-hck"/><path class="amwsk3_we"/>`,
		"fallback": "pikaicons:search-big-duo-solid",
	});
}

export default Component;
