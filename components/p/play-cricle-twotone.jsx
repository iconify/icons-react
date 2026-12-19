import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qq6zoabhv.css';
import '../../css/n/nsrizibjh.css';
import '../../css/y/ycirk-oxg.css';
import '../../css/e/ev8j7cbio.css';
import '../../css/p/phnbafbfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qq6zoabhv"/><path class="nsrizibjh"/><path class="ycirk-oxg"/><path class="ev8j7cbio"/><path class="phnbafbfq"/></g>`,
		"fallback": "fmicon:play-cricle-twotone",
	});
}

export default Component;
