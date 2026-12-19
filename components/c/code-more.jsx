import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qle0b7b4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qle0b7b4y"/>`,
		"fallback": "qingicon:code-more",
	});
}

export default Component;
