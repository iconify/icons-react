import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h9lm7-v2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h9lm7-v2o"/>`,
		"fallback": "tabler:hourglass-empty-filled",
	});
}

export default Component;
