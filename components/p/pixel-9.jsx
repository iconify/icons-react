import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ik-zfm8vs.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ik-zfm8vs"/>`,
		"fallback": "pinhead:pixel-9",
	});
}

export default Component;
