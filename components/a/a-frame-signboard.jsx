import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yd7kc3bbb.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yd7kc3bbb"/>`,
		"fallback": "pinhead:a-frame-signboard",
	});
}

export default Component;
