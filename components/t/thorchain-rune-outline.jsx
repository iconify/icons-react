import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ou_r-w5tv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ou_r-w5tv"/>`,
		"fallback": "fmicon:thorchain-rune-outline",
	});
}

export default Component;
