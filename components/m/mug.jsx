import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5i-jpqhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l5i-jpqhv"/>`,
		"fallback": "qingicon:mug",
	});
}

export default Component;
