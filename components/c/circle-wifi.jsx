import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/by_i_5eqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="by_i_5eqw"/>`,
		"fallback": "qingicon:circle-wifi",
	});
}

export default Component;
