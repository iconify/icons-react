import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hzc9_o1rh.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hzc9_o1rh"/>`,
		"fallback": "devicon-plain:cubase-wordmark",
	});
}

export default Component;
