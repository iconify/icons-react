import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/va42xccxr.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="va42xccxr"/>`,
		"fallback": "devicon-plain:plausible-wordmark",
	});
}

export default Component;
