import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qbel1qb-p.css';
import '../../css/g/g2tkcgboe.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qbel1qb-p"/><path class="g2tkcgboe"/>`,
		"fallback": "flag:so-4x3",
	});
}

export default Component;
