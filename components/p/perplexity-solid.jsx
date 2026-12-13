import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f8pa23bfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f8pa23bfh"/>`,
		"fallback": "iconaut:perplexity-solid",
	});
}

export default Component;
