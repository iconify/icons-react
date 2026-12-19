import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wu38ahk4p.css';
import '../../css/a/aazffkb2f.css';
import '../../css/c/c8dx89btv.css';
import '../../css/o/ojv6y_9yi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wu38ahk4p"/><path class="aazffkb2f"/><path class="c8dx89btv"/><path class="ojv6y_9yi"/></g>`,
		"fallback": "fmicon:timer-start-twotone",
	});
}

export default Component;
