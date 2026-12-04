import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zlyb5wb4l.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zlyb5wb4l"/>`,
		"fallback": "selfhst:sable-matrix-light",
	});
}

export default Component;
