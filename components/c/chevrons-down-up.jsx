import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n2eehac7k.css';
import '../../css/v/vt7twcchh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="n2eehac7k"/><path class="vt7twcchh"/></g>`,
		"fallback": "matita:chevrons-down-up",
	});
}

export default Component;
