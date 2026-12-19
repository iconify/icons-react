import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lw9bs1cih.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jckb10bak.css';
import '../../css/i/i9wjx3bnp.css';
import '../../css/v/v54j6cczn.css';
import '../../css/c/c_8plesun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lw9bs1cih secondary"/><g class="dt0cm9dhy primary"><path class="jckb10bak"/><path class="i9wjx3bnp"/><path class="v54j6cczn"/><path class="c_8plesun"/></g>`,
		"fallback": "iconaut:shopping-bag-clock-duo",
	});
}

export default Component;
