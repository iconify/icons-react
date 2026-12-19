import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/npt8x5qxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="npt8x5qxw"/>`,
		"fallback": "qingicon:char-letter-x",
	});
}

export default Component;
