import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh8j08bag.css';
import '../../css/b/bk1w1wbvo.css';
import '../../css/v/v9hynznnq.css';
import '../../css/f/flcvngbuy.css';
import '../../css/y/yqfg01yid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kh8j08bag"/><path class="bk1w1wbvo"/><path class="v9hynznnq"/><path class="flcvngbuy"/><path class="yqfg01yid"/></g>`,
		"fallback": "kubai-line:cloud-rain-heavy",
	});
}

export default Component;
