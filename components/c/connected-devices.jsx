import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ua0qkoixy.css';
import '../../css/m/m1wwg5gjw.css';
import '../../css/o/o2cza7b9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ua0qkoixy"/><line x1="8" x2="8" y1="12" y2="16.5"/><line x1="5.5" x2="10.5" y1="16.5" y2="16.5"/><rect class="m1wwg5gjw"/><line x1="18.5" x2="19.5" y1="18.25" y2="18.25"/><path class="o2cza7b9l"/></g>`,
		"fallback": "nodo:connected-devices",
	});
}

export default Component;
