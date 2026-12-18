import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wqdgeacvo.css';
import '../../css/l/lr-fv993b.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wqdgeacvo"/><path class="lr-fv993b"/>`,
		"fallback": "selfhst:webssh-dark",
	});
}

export default Component;
