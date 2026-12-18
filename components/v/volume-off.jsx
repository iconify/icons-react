import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/h/hgajz1zmi.css';
import '../../css/c/c1r88wfpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="hgajz1zmi"/><path class="c1r88wfpu"/></g>`,
		"fallback": "biskit:volume-off",
	});
}

export default Component;
