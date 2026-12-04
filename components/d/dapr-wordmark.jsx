import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tx7sumpae.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tx7sumpae"/>`,
		"fallback": "devicon-plain:dapr-wordmark",
	});
}

export default Component;
