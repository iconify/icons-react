import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rzc4aehvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rzc4aehvg"/>`,
		"fallback": "qingicon:home-door-open-round",
	});
}

export default Component;
