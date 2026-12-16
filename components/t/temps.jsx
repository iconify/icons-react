import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a50e49-8s.css';
import '../../css/y/ym4959b0e.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a50e49-8s"/><path class="ym4959b0e"/>`,
		"fallback": "selfhst:temps",
	});
}

export default Component;
