import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jcaxzwb1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jcaxzwb1n"/>`,
		"fallback": "iconaut:webflow-solid",
	});
}

export default Component;
