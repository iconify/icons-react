import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/syodxpb3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="syodxpb3j"/>`,
		"fallback": "qingicon:lock-line",
	});
}

export default Component;
