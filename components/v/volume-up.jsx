import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uk5_ccxbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uk5_ccxbb"/>`,
		"fallback": "qingicon:volume-up",
	});
}

export default Component;
