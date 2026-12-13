import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k1fjsxc0r.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a5je-8bvt.css';
import '../../css/w/wb6tms-un.css';
import '../../css/f/f9d6j4bsa.css';
import '../../css/j/j-wq04xhu.css';
import '../../css/w/wr3oaouqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k1fjsxc0r secondary"/><g class="dt0cm9dhy primary"><path class="a5je-8bvt"/><path class="wb6tms-un"/><path class="f9d6j4bsa"/><path class="j-wq04xhu"/><path class="wr3oaouqq"/></g>`,
		"fallback": "iconaut:mic-off-duo",
	});
}

export default Component;
