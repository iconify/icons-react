import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/az450lszr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="az450lszr"/>`,
		"fallback": "qingicon:dining-table",
	});
}

export default Component;
