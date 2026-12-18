import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cabl_qbth.css';
import '../../css/l/l5q2_tnoc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cabl_qbth"/><path class="l5q2_tnoc"/>`,
		"fallback": "pikaicons:dribbble-contrast",
	});
}

export default Component;
