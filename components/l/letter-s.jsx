import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zq9zi9fxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zq9zi9fxg"/>`,
		"fallback": "kineticons:letter-s",
	});
}

export default Component;
