import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q8f8-6l3z.css';
import '../../css/m/m35s4eact.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q8f8-6l3z"/><path class="m35s4eact"/>`,
		"fallback": "devicon:testcafe-wordmark",
	});
}

export default Component;
