import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kiu1bcvll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kiu1bcvll"/>`,
		"fallback": "biskit:copy-2",
	});
}

export default Component;
