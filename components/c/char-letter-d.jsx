import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9p8-sb7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r9p8-sb7d"/>`,
		"fallback": "qingicon:char-letter-d",
	});
}

export default Component;
