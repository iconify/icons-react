import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/u/u64j3ogbb.css';
import '../../css/l/l24rpx0vi.css';
import '../../css/j/jywbhhbfc.css';
import '../../css/f/fd3c50b6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="u64j3ogbb"/><path class="l24rpx0vi"/><path class="jywbhhbfc"/><path class="fd3c50b6m"/></g>`,
		"fallback": "biskit:inbox-outgoing",
	});
}

export default Component;
