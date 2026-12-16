import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tdz9v5bjp.css';
import '../../css/d/dbl6ebcyi.css';
import '../../css/k/kzhburmbu.css';
import '../../css/p/ptl1b_wvq.css';
import '../../css/o/o0b413gcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="tdz9v5bjp"/><path class="dbl6ebcyi wm-shine"/><path class="kzhburmbu wm-k"/><path class="ptl1b_wvq wm-a"/><path class="o0b413gcn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:crayon",
	});
}

export default Component;
