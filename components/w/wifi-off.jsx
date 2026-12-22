import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i-_fzlvns.css';
import '../../css/b/bywmu7zgj.css';
import '../../css/w/wo9v9ub6a.css';
import '../../css/x/xvklj1iyi.css';
import '../../css/d/dce6_0t5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="i-_fzlvns"/><path class="bywmu7zgj"/><path class="wo9v9ub6a"/><path class="xvklj1iyi"/><path class="dce6_0t5n"/></g>`,
		"fallback": "matita:wifi-off",
	});
}

export default Component;
