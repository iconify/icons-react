import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/n/n--3cp7cr.css';
import '../../css/j/j-r8iwbkh.css';
import '../../css/o/o7rchn3_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="n--3cp7cr"/><path class="j-r8iwbkh"/><path class="o7rchn3_a"/></g>`,
		"fallback": "biskit:safe-2",
	});
}

export default Component;
