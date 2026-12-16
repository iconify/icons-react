import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k3ip4yvre.css';

const viewBox = {"width":139,"height":120};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k3ip4yvre"/>`,
		"fallback": "thesvg-color:pydantic",
	});
}

export default Component;
