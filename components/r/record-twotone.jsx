import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qm5ye8tqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qm5ye8tqq"/>`,
		"fallback": "fmicon:record-twotone",
	});
}

export default Component;
