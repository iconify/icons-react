import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dzln8tfma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dzln8tfma"/>`,
		"fallback": "qingicon:square-rhombus",
	});
}

export default Component;
