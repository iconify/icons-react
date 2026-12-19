import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xgt_xlb7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xgt_xlb7i"/>`,
		"fallback": "qingicon:paint-brush",
	});
}

export default Component;
