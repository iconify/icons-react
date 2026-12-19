import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lnjz3abtl.css';
import '../../css/k/kwsw870qh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lnjz3abtl"/><path class="kwsw870qh"/></g>`,
		"fallback": "fmicon:arrow-circle-down-twotone",
	});
}

export default Component;
