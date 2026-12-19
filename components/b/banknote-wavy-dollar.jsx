import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l7mb4j8hy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l7mb4j8hy"/>`,
		"fallback": "qingicon:banknote-wavy-dollar",
	});
}

export default Component;
