import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9b_tqett.css';
import '../../css/b/btohyhbdt.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y9b_tqett"/><path class="btohyhbdt"/>`,
		"fallback": "devicon:circle-wordmark",
	});
}

export default Component;
