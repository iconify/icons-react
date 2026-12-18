import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wulo37bef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wulo37bef"/>`,
		"fallback": "pikaicons:pencil-edit-swoosh-solid",
	});
}

export default Component;
