import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ucl0xbbjf.css';
import '../../css/e/ebfhc3bac.css';
import '../../css/h/hodyelmpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ucl0xbbjf"/><path class="ebfhc3bac"/><path class="hodyelmpx"/></g>`,
		"fallback": "biskit:download",
	});
}

export default Component;
