import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o1ti6sbhd.css';
import '../../css/b/bk82xdbyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o1ti6sbhd"/><path class="bk82xdbyi"/>`,
		"fallback": "pikaicons:arrow-right-duo-stroke",
	});
}

export default Component;
