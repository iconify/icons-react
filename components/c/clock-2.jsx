import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oqs1f-beu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oqs1f-beu"/>`,
		"fallback": "qingicon:clock-2",
	});
}

export default Component;
