import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s27vb1zwq.css';
import '../../css/f/f5q372mbj.css';
import '../../css/q/qyk0ekbkh.css';
import '../../css/j/jk6hjnbif.css';
import '../../css/j/ji71jccen.css';
import '../../css/r/r7ao24n4h.css';
import '../../css/z/zus3k94wd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s27vb1zwq"/><path class="f5q372mbj"/><path class="qyk0ekbkh"/><path class="jk6hjnbif"/><path class="ji71jccen"/><path class="r7ao24n4h"/><path class="zus3k94wd"/></g>`,
		"fallback": "kineticons:trophy-filled",
	});
}

export default Component;
