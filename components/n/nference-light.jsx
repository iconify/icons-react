import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f2lrdkgtx.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f2lrdkgtx"/>`,
		"fallback": "selfhst:nference-light",
	});
}

export default Component;
