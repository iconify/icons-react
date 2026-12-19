import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wogvk7cyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wogvk7cyl"/>`,
		"fallback": "qingicon:recycle-square-center",
	});
}

export default Component;
