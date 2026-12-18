import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vsyfbzxxx.css';
import '../../css/y/ya7m6-bkw.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vsyfbzxxx"/><path class="ya7m6-bkw"/>`,
		"fallback": "selfhst:vast-dark",
	});
}

export default Component;
