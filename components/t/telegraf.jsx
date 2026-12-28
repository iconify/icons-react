import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zkw_y58ro.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zkw_y58ro"/>`,
		"fallback": "devicon:telegraf",
	});
}

export default Component;
