import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vic_3jhng.css';
import '../../css/y/yhk2imusu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vic_3jhng"/><line x1="14" x2="12.75" y1="13.5" y2="8.75"/><line x1="11.25" x2="14" y1="8.75" y2="8.75"/><path class="yhk2imusu"/></g>`,
		"fallback": "nodo:personal-watercraft",
	});
}

export default Component;
