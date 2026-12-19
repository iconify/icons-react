import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tzdx_o20r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tzdx_o20r"/>`,
		"fallback": "qingicon:char-square-number-3",
	});
}

export default Component;
