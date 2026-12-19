import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/umra67bnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="umra67bnq"/>`,
		"fallback": "qingicon:space-horiz",
	});
}

export default Component;
