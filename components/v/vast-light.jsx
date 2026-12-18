import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c6fybublw.css';
import '../../css/s/svciewc0i.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c6fybublw"/><path class="svciewc0i"/>`,
		"fallback": "selfhst:vast-light",
	});
}

export default Component;
