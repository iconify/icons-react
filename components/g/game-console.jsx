import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ecpw-xbvo.css';
import '../../css/w/wlp0urz6j.css';
import '../../css/m/m89rbcyqm.css';
import '../../css/t/tpvas01js.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ecpw-xbvo"/><path class="wlp0urz6j"/><path class="m89rbcyqm"/><path class="tpvas01js"/></g>`,
		"fallback": "kubai-line:game-console",
	});
}

export default Component;
