import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tx9pse_-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tx9pse_-y"/>`,
		"fallback": "withicons:sim-card-solid",
	});
}

export default Component;
