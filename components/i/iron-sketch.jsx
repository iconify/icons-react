import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/d1qkjxb5a.css';
import '../../css/l/la5xgljcc.css';
import '../../css/r/r1oqq0b-x.css';
import '../../css/b/bqoqbwbvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="d1qkjxb5a"/><path class="la5xgljcc wm-k"/><path class="r1oqq0b-x wm-k"/><path class="bqoqbwbvi wm-a"/></g>`,
		"fallback": "withicons:iron-sketch",
	});
}

export default Component;
