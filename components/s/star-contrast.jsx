import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bdlu7cbfb.css';
import '../../css/h/h2mph3fhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bdlu7cbfb"/><path class="h2mph3fhb"/>`,
		"fallback": "pikaicons:star-contrast",
	});
}

export default Component;
