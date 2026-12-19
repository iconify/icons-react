import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hkn08n7or.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hkn08n7or"/>`,
		"fallback": "qingicon:maintenance",
	});
}

export default Component;
