import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a6cicfbvj.css';
import '../../css/c/c8-_isb6y.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a6cicfbvj"/><path class="c8-_isb6y"/>`,
		"fallback": "selfhst:upbrr",
	});
}

export default Component;
