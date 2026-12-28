import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rnnh8tooz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rnnh8tooz"/>`,
		"fallback": "kubai-line:squares-unite",
	});
}

export default Component;
