import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ljvcudurg.css';
import '../../css/q/q4kakhtyq.css';
import '../../css/f/fwg__4nsy.css';
import '../../css/e/et_lmzo7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ljvcudurg"/><path class="q4kakhtyq"/><path class="fwg__4nsy"/><path class="et_lmzo7b"/></g>`,
		"fallback": "biskit:wallet-search-2",
	});
}

export default Component;
