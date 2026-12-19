import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uegg2-bkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uegg2-bkq"/>`,
		"fallback": "qingicon:arrow-split-right-round",
	});
}

export default Component;
