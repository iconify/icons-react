import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hpb_i-w8y.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hpb_i-w8y"/>`,
		"fallback": "pinhead:pixel-5",
	});
}

export default Component;
