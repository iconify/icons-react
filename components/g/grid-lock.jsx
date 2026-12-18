import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a4ow6nwwl.css';
import '../../css/f/f2pqn5bcc.css';
import '../../css/j/j151ozfxa.css';
import '../../css/w/wr2i5sbpr.css';
import '../../css/o/owe2kfhox.css';
import '../../css/p/pgyq57bbv.css';
import '../../css/u/u7tqgvb9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a4ow6nwwl"/><path class="f2pqn5bcc"/><path class="j151ozfxa"/><path class="wr2i5sbpr"/><path class="owe2kfhox"/><path class="pgyq57bbv"/><path class="u7tqgvb9y"/></g>`,
		"fallback": "biskit:grid-lock",
	});
}

export default Component;
