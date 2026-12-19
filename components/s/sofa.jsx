import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jedqn80nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jedqn80nn"/>`,
		"fallback": "qingicon:sofa",
	});
}

export default Component;
