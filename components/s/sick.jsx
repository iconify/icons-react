import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/c/ckl6qib_i.css';
import '../../css/r/r66iosbim.css';
import '../../css/r/ruqt1rbhz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="ckl6qib_i"/><circle class="r66iosbim"/><path class="ruqt1rbhz"/><line x1="9" x2="15" y1="15.25" y2="15.25"/><line x1="3.5" x2="5.5" y1="10.25" y2="12.5"/><line x1="20.5" x2="18.5" y1="10.25" y2="12.5"/></g>`,
		"fallback": "nodo:sick",
	});
}

export default Component;
