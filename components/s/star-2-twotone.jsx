import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f1g13ibya.css';
import '../../css/q/q76o1ac2q.css';
import '../../css/n/nba-v9b9x.css';
import '../../css/r/r27y7qcgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f1g13ibya"/><path class="q76o1ac2q"/><path class="nba-v9b9x"/><path class="r27y7qcgm"/></g>`,
		"fallback": "fmicon:star-2-twotone",
	});
}

export default Component;
