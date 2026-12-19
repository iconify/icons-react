import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/afd-7jrnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="afd-7jrnn"/>`,
		"fallback": "qingicon:gamepad-tall",
	});
}

export default Component;
