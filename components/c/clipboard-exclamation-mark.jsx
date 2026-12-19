import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u88x4xoak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u88x4xoak"/>`,
		"fallback": "qingicon:clipboard-exclamation-mark",
	});
}

export default Component;
