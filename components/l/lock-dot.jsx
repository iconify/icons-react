import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/ptjhkci7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ptjhkci7j"/>`,
		"fallback": "qingicon:lock-dot",
	});
}

export default Component;
