import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/adxtn5deq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="adxtn5deq"/>`,
		"fallback": "qingicon:life-buoy",
	});
}

export default Component;
