import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pgy6ufb7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pgy6ufb7n"/>`,
		"fallback": "nodo:video-settings",
	});
}

export default Component;
