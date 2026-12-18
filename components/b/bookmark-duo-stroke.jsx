import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f_ccy9btj.css';
import '../../css/r/r_3ginenc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f_ccy9btj"/><path class="r_3ginenc"/>`,
		"fallback": "pikaicons:bookmark-duo-stroke",
	});
}

export default Component;
