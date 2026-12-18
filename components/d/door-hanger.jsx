import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rit15jh4l.css';
import '../../css/e/e6m1jbc1y.css';
import '../../css/t/tcqamsbki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rit15jh4l"/><circle class="e6m1jbc1y"/><line x1="14.25" x2="18" y1="7.25" y2="7.25"/><path class="tcqamsbki"/></g>`,
		"fallback": "nodo:door-hanger",
	});
}

export default Component;
