import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q65jbcb5f.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q65jbcb5f"/>`,
		"fallback": "devicon-plain:kyverno-wordmark",
	});
}

export default Component;
