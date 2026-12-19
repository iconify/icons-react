import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m-o_qvbdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m-o_qvbdb"/>`,
		"fallback": "qingicon:dice-6",
	});
}

export default Component;
