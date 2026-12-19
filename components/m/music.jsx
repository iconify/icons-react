import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m3qu4lb3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m3qu4lb3w"/>`,
		"fallback": "qingicon:music",
	});
}

export default Component;
