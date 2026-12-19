import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k0es8g31e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k0es8g31e"/>`,
		"fallback": "fmicon:star-outline",
	});
}

export default Component;
