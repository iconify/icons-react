import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zqd2kxdez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zqd2kxdez"/>`,
		"fallback": "qingicon:circle-dashed-arrow-left",
	});
}

export default Component;
