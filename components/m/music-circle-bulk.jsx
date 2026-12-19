import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f58wljz6h.css';
import '../../css/q/qmwcflb9a.css';
import '../../css/u/ufx-8obfo.css';
import '../../css/v/vmenvrbbg.css';
import '../../css/a/ap9ukyb5e.css';
import '../../css/l/lgj11rbhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f58wljz6h"/><path class="qmwcflb9a"/><path class="ufx-8obfo"/><path class="vmenvrbbg"/><path class="ap9ukyb5e"/><path class="lgj11rbhr"/></g>`,
		"fallback": "fmicon:music-circle-bulk",
	});
}

export default Component;
