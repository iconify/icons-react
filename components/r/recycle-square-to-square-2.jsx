import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lxy-8yz_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lxy-8yz_m"/>`,
		"fallback": "qingicon:recycle-square-to-square-2",
	});
}

export default Component;
