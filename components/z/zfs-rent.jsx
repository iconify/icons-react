import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q2jtu759i.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q2jtu759i"/>`,
		"fallback": "selfhst:zfs-rent",
	});
}

export default Component;
