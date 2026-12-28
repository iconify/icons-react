import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ieyn-bn4v.css';
import '../../css/f/ftre8kjbt.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ieyn-bn4v"/><path class="ftre8kjbt"/>`,
		"fallback": "flag:eu-1x1",
	});
}

export default Component;
