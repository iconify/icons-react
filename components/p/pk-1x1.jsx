import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j85aj7b1i.css';
import '../../css/e/e2_g58t-h.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j85aj7b1i"/><path class="e2_g58t-h"/>`,
		"fallback": "flag:pk-1x1",
	});
}

export default Component;
