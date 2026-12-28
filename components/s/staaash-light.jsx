import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nu3ezu-sm.css';
import '../../css/n/n9yl5cjzx.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nu3ezu-sm"/><path class="n9yl5cjzx"/>`,
		"fallback": "selfhst:staaash-light",
	});
}

export default Component;
