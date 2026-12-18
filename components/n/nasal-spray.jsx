import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aoiu3bbdo.css';
import '../../css/w/wentqybyr.css';
import '../../css/d/djx31_5jy.css';
import '../../css/d/dotik7bgl.css';
import '../../css/o/o576xvbhf.css';
import '../../css/g/gqqkqjb5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="aoiu3bbdo"/><rect class="wentqybyr"/><path class="djx31_5jy"/><circle class="dotik7bgl"/><circle class="o576xvbhf"/><circle class="gqqkqjb5y"/><line x1="9.5" x2="14.5" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:nasal-spray",
	});
}

export default Component;
