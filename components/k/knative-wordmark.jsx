import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d0ln7fbvn.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d0ln7fbvn"/>`,
		"fallback": "devicon-plain:knative-wordmark",
	});
}

export default Component;
