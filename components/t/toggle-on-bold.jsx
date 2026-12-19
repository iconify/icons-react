import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lnewa3e3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lnewa3e3h"/>`,
		"fallback": "fmicon:toggle-on-bold",
	});
}

export default Component;
