import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/ui1dehb2f.css';
import '../../css/k/kqi3tac5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ui1dehb2f"/><path class="kqi3tac5a"/></g>`,
		"fallback": "fmicon:dislike-twotone",
	});
}

export default Component;
