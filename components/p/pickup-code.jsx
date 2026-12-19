import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rcddqkzzx.css';
import '../../css/g/g59rghm2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rcddqkzzx"/><path class="g59rghm2p"/></g>`,
		"fallback": "siunta:pickup-code",
	});
}

export default Component;
