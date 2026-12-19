import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hsuta5bds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hsuta5bds"/>`,
		"fallback": "qingicon:keyline",
	});
}

export default Component;
