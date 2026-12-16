import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i672k2w9i.css';

const viewBox = {"width":121,"height":28};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="i672k2w9i"/>`,
		"fallback": "thesvg-color:atomgit",
	});
}

export default Component;
