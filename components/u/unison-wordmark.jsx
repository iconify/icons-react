import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr6z41mrt.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zr6z41mrt"/>`,
		"fallback": "devicon-plain:unison-wordmark",
	});
}

export default Component;
