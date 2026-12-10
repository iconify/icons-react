import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/quk7shb_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="quk7shb_e"/>`,
		"fallback": "tabler:number-100-dots",
	});
}

export default Component;
