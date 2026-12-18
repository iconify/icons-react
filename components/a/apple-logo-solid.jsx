import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ilbfrvekt.css';
import '../../css/u/u3ujv5bux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ilbfrvekt"/><path class="u3ujv5bux"/>`,
		"fallback": "pikaicons:apple-logo-solid",
	});
}

export default Component;
