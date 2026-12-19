import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/tqe9rbcvk.css';
import '../../css/y/ymyia7byq.css';
import '../../css/t/tz25avbzr.css';
import '../../css/f/ffd0zcbnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="tqe9rbcvk"/><path class="ymyia7byq"/><path class="tz25avbzr"/><path class="ffd0zcbnx"/></g>`,
		"fallback": "fmicon:strongbox",
	});
}

export default Component;
