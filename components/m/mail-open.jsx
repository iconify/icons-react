import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/trws1kwow.css';
import '../../css/w/wbk-jpxmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="trws1kwow"/><path class="wbk-jpxmr"/></g>`,
		"fallback": "biskit:mail-open",
	});
}

export default Component;
