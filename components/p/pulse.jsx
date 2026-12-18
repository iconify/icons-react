import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ahq5kk-as.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ahq5kk-as"/>`,
		"fallback": "nodo:pulse",
	});
}

export default Component;
