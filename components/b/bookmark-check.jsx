import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vq26xbblg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vq26xbblg"/>`,
		"fallback": "qingicon:bookmark-check",
	});
}

export default Component;
