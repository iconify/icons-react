import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rlly7hk_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rlly7hk_z"/>`,
		"fallback": "qingicon:align-top",
	});
}

export default Component;
