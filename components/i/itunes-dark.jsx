import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i825i9bdg.css';
import '../../css/z/zv1oaegyv.css';
import '../../css/b/bk8o6uekz.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i825i9bdg"/><path class="zv1oaegyv"/><path class="bk8o6uekz"/>`,
		"fallback": "selfhst:itunes-dark",
	});
}

export default Component;
