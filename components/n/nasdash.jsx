import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t230j0b7a.css';
import '../../css/l/lqj-wtx2s.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t230j0b7a"/><path class="lqj-wtx2s"/>`,
		"fallback": "selfhst:nasdash",
	});
}

export default Component;
