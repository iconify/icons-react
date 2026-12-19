import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yiymky9ak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yiymky9ak"/>`,
		"fallback": "qingicon:layout-table-2",
	});
}

export default Component;
