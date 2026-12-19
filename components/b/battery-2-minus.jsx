import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/reczj1wac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="reczj1wac"/>`,
		"fallback": "qingicon:battery-2-minus",
	});
}

export default Component;
