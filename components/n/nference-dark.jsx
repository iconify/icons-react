import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_d9u8b7n.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t_d9u8b7n"/>`,
		"fallback": "selfhst:nference-dark",
	});
}

export default Component;
