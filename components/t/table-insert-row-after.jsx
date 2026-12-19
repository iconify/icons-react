import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ozb1e9b5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ozb1e9b5q"/>`,
		"fallback": "qingicon:table-insert-row-after",
	});
}

export default Component;
