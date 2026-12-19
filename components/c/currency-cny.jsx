import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bgg2qgwvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bgg2qgwvg"/>`,
		"fallback": "qingicon:currency-cny",
	});
}

export default Component;
