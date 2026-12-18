import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bgow4tyhy.css';
import '../../css/j/j1l0_pbid.css';
import '../../css/j/jrmcfu9hb.css';
import '../../css/r/rriqf1b1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bgow4tyhy"/><path class="j1l0_pbid"/><path class="jrmcfu9hb"/><path class="rriqf1b1t"/></g>`,
		"fallback": "biskit:layout",
	});
}

export default Component;
