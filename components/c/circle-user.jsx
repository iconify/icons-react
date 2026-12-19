import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l9_9r6i5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l9_9r6i5n"/>`,
		"fallback": "qingicon:circle-user",
	});
}

export default Component;
