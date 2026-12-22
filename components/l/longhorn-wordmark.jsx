import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gh726lfig.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gh726lfig"/>`,
		"fallback": "devicon-plain:longhorn-wordmark",
	});
}

export default Component;
