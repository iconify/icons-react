import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jcehq2bhq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jcehq2bhq"/>`,
		"fallback": "qingicon:plug",
	});
}

export default Component;
