import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a443g87qi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a443g87qi"/>`,
		"fallback": "qingicon:shopping-bag-lightning",
	});
}

export default Component;
