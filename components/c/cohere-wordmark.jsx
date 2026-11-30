import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vetm2ybum.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vetm2ybum"/>`,
		"fallback": "devicon-plain:cohere-wordmark",
	});
}

export default Component;
