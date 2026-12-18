import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bg_m8lbpc.css';
import '../../css/l/lt-ugqu1z.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bg_m8lbpc"/><path class="lt-ugqu1z"/>`,
		"fallback": "selfhst:webssh-light",
	});
}

export default Component;
