import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b4kn7tbim.css';

const viewBox = {"width":300,"height":82.413};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b4kn7tbim"/>`,
		"fallback": "thesvg-color:nestle",
	});
}

export default Component;
