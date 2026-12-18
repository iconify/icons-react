import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/g/gp0egaclj.css';
import '../../css/a/adkzc8bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><circle class="m4l-9ybuj"/><circle class="gp0egaclj"/><path class="adkzc8bbj"/></g>`,
		"fallback": "biskit:robot-vacuum",
	});
}

export default Component;
