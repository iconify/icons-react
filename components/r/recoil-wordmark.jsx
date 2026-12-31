import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w9dx08bas.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w9dx08bas"/>`,
		"fallback": "devicon:recoil-wordmark",
	});
}

export default Component;
