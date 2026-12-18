import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hlv0crvyh.css';
import '../../css/t/tgy0iq4iw.css';
import '../../css/o/oab5dowjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hlv0crvyh"/><path class="tgy0iq4iw"/><path class="oab5dowjy"/></g>`,
		"fallback": "biskit:import-circle-2",
	});
}

export default Component;
