import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bodthoqfj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nkw_q1bwg.css';
import '../../css/f/f2ko8hdgy.css';
import '../../css/v/vo6ezkpyw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bodthoqfj secondary"/><g class="dt0cm9dhy primary"><path class="nkw_q1bwg"/><path class="f2ko8hdgy"/><path class="vo6ezkpyw"/></g>`,
		"fallback": "iconaut:inbox-check-duo",
	});
}

export default Component;
