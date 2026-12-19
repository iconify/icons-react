import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/y/yrr6fda2q.css';
import '../../css/e/edoqglozm.css';
import '../../css/b/b4nw8q7qn.css';
import '../../css/l/lw8kxf6zf.css';
import '../../css/t/testcrbgf.css';
import '../../css/o/ozjxgnb2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="yrr6fda2q"/><path class="edoqglozm"/><path class="b4nw8q7qn"/><path class="lw8kxf6zf"/><path class="testcrbgf"/><path class="ozjxgnb2b"/></g>`,
		"fallback": "fmicon:setting-3-bulk",
	});
}

export default Component;
