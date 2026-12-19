import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a-2-l-9my.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a-2-l-9my"/>`,
		"fallback": "devicon-plain:linkerd",
	});
}

export default Component;
