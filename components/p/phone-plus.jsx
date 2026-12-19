import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dhk_49s_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dhk_49s_j"/>`,
		"fallback": "qingicon:phone-plus",
	});
}

export default Component;
