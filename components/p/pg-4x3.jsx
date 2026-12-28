import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tgrq921at.css';
import '../../css/i/igkhvfdmh.css';
import '../../css/c/c2p6gqb9b.css';
import '../../css/h/h_ytrb1vr.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tgrq921at"/><path class="igkhvfdmh"/><path class="c2p6gqb9b"/><path class="h_ytrb1vr"/>`,
		"fallback": "flag:pg-4x3",
	});
}

export default Component;
