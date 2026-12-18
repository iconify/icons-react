import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/df5lji03n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="df5lji03n"/>`,
		"fallback": "kubai-line:plus",
	});
}

export default Component;
