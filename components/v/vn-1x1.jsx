import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/chf246yyk.css';
import '../../css/f/fv0t0mo0z.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="chf246yyk"/><path class="fv0t0mo0z"/>`,
		"fallback": "flag:vn-1x1",
	});
}

export default Component;
