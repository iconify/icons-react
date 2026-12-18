import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/ke2ig9n7u.css';
import '../../css/h/hw0m63q4y.css';
import '../../css/u/u80yt5bhp.css';
import '../../css/p/pp3lscbpq.css';
import '../../css/b/b0nzgxbzl.css';
import '../../css/i/ic8--nbfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ke2ig9n7u"/><path class="hw0m63q4y"/><path class="u80yt5bhp"/><path class="pp3lscbpq"/><path class="b0nzgxbzl"/><path class="ic8--nbfc"/></g>`,
		"fallback": "biskit:hospital",
	});
}

export default Component;
