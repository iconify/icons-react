import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/p/p8fuidb9i.css';
import '../../css/x/x3mb57a_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="p8fuidb9i"/><line x1="9.5" x2="11.25" y1="12" y2="16"/><path class="x3mb57a_f"/><line x1="15" x2="15" y1="7.5" y2="8.75"/><line x1="15" x2="15" y1="15.25" y2="16.5"/></g>`,
		"fallback": "nodo:coin-real",
	});
}

export default Component;
