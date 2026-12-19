import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/so_c6_boq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="so_c6_boq"/>`,
		"fallback": "qingicon:char-number-5",
	});
}

export default Component;
