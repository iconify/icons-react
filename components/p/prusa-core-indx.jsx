import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mml0goiun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mml0goiun"/>`,
		"fallback": "cbi:prusa-core-indx",
	});
}

export default Component;
