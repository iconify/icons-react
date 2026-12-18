import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o9iu5dbqb.css';
import '../../css/s/ss9pfb9xd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o9iu5dbqb"/><line x1="7.25" x2="9.37" y1="16.25" y2="14.13"/><line x1="5.31" x2="5.31" y1="18.19" y2="21"/><path class="ss9pfb9xd"/><line x1="15.25" x2="14.75" y1="11.5" y2="13.25"/><line x1="18.75" x2="18.25" y1="11.5" y2="13.25"/></g>`,
		"fallback": "nodo:weather-radar",
	});
}

export default Component;
