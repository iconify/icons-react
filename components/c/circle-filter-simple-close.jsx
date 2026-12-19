import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jfeewgb5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jfeewgb5n"/>`,
		"fallback": "qingicon:circle-filter-simple-close",
	});
}

export default Component;
