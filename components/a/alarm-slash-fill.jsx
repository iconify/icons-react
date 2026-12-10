import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mhzzu5bue.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mhzzu5bue"/>`,
		"fallback": "pullo:alarm-slash-fill",
	});
}

export default Component;
