import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wmc8oqvuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wmc8oqvuw"/>`,
		"fallback": "kubai-line:arrow-big-up",
	});
}

export default Component;
