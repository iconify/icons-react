import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j8ie-qoaa.css';
import '../../css/h/h25x8lbnv.css';
import '../../css/i/i0b6uibpu.css';
import '../../css/x/xqldd7sqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j8ie-qoaa"/><path class="h25x8lbnv"/><path class="i0b6uibpu"/><path class="xqldd7sqa"/></g>`,
		"fallback": "biskit:star-move",
	});
}

export default Component;
