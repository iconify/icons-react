import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zv88p2bbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zv88p2bbq"/>`,
		"fallback": "qingicon:shooting-star",
	});
}

export default Component;
