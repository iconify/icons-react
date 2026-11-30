import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q8lrrpbjg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q8lrrpbjg"/>`,
		"fallback": "kineticons:perplexity-logo",
	});
}

export default Component;
