import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtum2dbvw.css';
import '../../css/u/u798lbctd.css';
import '../../css/l/lfpy78yzr.css';
import '../../css/w/wf1e7_b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rtum2dbvw"/><circle class="u798lbctd"/><circle class="lfpy78yzr"/><path class="wf1e7_b8x"/></g>`,
		"fallback": "nodo:cassette",
	});
}

export default Component;
