import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cg_xi5ghh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cg_xi5ghh"/>`,
		"fallback": "qingicon:char-circle-letter-u",
	});
}

export default Component;
