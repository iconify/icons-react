import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/g/gp0egaclj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="gp0egaclj"/><line x1="14.34" x2="15.85" y1="6.21" y2="7.07"/><line x1="18.11" x2="17.52" y1="13.3" y2="14.93"/><line x1="11.78" x2="10.07" y1="18.25" y2="17.94"/><line x1="5.81" x2="5.81" y1="12.87" y2="11.13"/><line x1="9.18" x2="10.75" y1="6.7" y2="6.13"/></g>`,
		"fallback": "nodo:bagel",
	});
}

export default Component;
