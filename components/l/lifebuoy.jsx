import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/a/aqhok2bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="aqhok2bbj"/><line x1="14.83" x2="18.36" y1="14.83" y2="18.36"/><line x1="9.17" x2="5.64" y1="14.83" y2="18.36"/><line x1="9.17" x2="5.64" y1="9.17" y2="5.64"/><line x1="14.83" x2="18.36" y1="9.17" y2="5.64"/></g>`,
		"fallback": "nodo:lifebuoy",
	});
}

export default Component;
