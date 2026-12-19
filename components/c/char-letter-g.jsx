import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mu78igz_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mu78igz_h"/>`,
		"fallback": "qingicon:char-letter-g",
	});
}

export default Component;
