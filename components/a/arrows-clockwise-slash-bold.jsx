import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/df44y9glv.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="df44y9glv"/>`,
		"fallback": "pullo:arrows-clockwise-slash-bold",
	});
}

export default Component;
