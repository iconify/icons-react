import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/w2kjsorhy.css';
import '../../css/s/sinnu08dt.css';
import '../../css/u/umr88dbxu.css';
import '../../css/o/onsu33b3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="w2kjsorhy"/><path class="sinnu08dt"/><path class="umr88dbxu"/><path class="onsu33b3h"/></g>`,
		"fallback": "matita:cloud-lightning",
	});
}

export default Component;
