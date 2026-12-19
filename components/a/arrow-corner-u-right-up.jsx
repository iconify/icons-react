import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hap52fbqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hap52fbqi"/>`,
		"fallback": "qingicon:arrow-corner-u-right-up",
	});
}

export default Component;
