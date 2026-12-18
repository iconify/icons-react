import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cdzablb1r.css';
import '../../css/h/h896--bkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cdzablb1r"/><path class="h896--bkz"/>`,
		"fallback": "pikaicons:apple-logo-duo-solid",
	});
}

export default Component;
