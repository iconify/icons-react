import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ra8h26iiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ra8h26iiw"/>`,
		"fallback": "qingicon:char-square-letter-t",
	});
}

export default Component;
