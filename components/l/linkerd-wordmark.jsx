import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xyypmn2ju.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xyypmn2ju"/>`,
		"fallback": "devicon-plain:linkerd-wordmark",
	});
}

export default Component;
