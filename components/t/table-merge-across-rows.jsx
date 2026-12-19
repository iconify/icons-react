import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lzho7sb_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lzho7sb_u"/>`,
		"fallback": "qingicon:table-merge-across-rows",
	});
}

export default Component;
