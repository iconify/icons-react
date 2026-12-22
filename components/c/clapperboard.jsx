import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/aw5njm9zu.css';
import '../../css/m/m8tfxjmrq.css';
import '../../css/c/c2icm4s5n.css';
import '../../css/f/fl43labkq.css';
import '../../css/m/m698hcb8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="aw5njm9zu"/><path class="m8tfxjmrq"/><path class="c2icm4s5n"/><path class="fl43labkq"/><path class="m698hcb8a"/></g>`,
		"fallback": "matita:clapperboard",
	});
}

export default Component;
