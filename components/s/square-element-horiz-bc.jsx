import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zqa9snfih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zqa9snfih"/>`,
		"fallback": "qingicon:square-element-horiz-bc",
	});
}

export default Component;
