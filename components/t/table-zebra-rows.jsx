import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kumj_zbxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kumj_zbxg"/>`,
		"fallback": "qingicon:table-zebra-rows",
	});
}

export default Component;
