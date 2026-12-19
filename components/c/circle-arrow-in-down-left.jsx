import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l_olh61qg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l_olh61qg"/>`,
		"fallback": "qingicon:circle-arrow-in-down-left",
	});
}

export default Component;
