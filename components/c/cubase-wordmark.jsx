import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dae7x2ufe.css';
import '../../css/v/vi_4l5bfi.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dae7x2ufe"/><path class="vi_4l5bfi"/>`,
		"fallback": "devicon:cubase-wordmark",
	});
}

export default Component;
