import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/lo2dts7by.css';
import '../../css/r/ra7eqnjff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="lo2dts7by"/><path class="ra7eqnjff"/></g>`,
		"fallback": "biskit:tag",
	});
}

export default Component;
