import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ubtv0acof.css';
import '../../css/v/villgb22d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ubtv0acof"/><path class="villgb22d"/>`,
		"fallback": "pikaicons:purse-bag-duo-stroke",
	});
}

export default Component;
