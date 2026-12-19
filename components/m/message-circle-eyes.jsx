import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q30zs9q0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q30zs9q0j"/>`,
		"fallback": "qingicon:message-circle-eyes",
	});
}

export default Component;
