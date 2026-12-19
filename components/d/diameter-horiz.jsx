import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z3qsx5bbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z3qsx5bbn"/>`,
		"fallback": "qingicon:diameter-horiz",
	});
}

export default Component;
