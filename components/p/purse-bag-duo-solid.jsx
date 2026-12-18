import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ld7t1ccyz.css';
import '../../css/g/gh61zbmud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ld7t1ccyz"/><path class="gh61zbmud"/>`,
		"fallback": "pikaicons:purse-bag-duo-solid",
	});
}

export default Component;
