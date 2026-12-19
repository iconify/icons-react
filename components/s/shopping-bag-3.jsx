import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c92uh3dai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c92uh3dai"/>`,
		"fallback": "qingicon:shopping-bag-3",
	});
}

export default Component;
