import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ypj_w1bom.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ypj_w1bom"/>`,
		"fallback": "qingicon:char-letter-h",
	});
}

export default Component;
