import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z7kciwbjm.css';
import '../../css/m/m-b__ibxs.css';
import '../../css/y/yhyb42bkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z7kciwbjm"/><line x1="14.5" x2="18" y1="14.5" y2="14.5"/><circle class="m-b__ibxs"/><circle class="yhyb42bkj"/><line x1="8" x2="10.5" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:forklift",
	});
}

export default Component;
