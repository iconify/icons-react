import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/sfq3sibpa.css';
import '../../css/j/jl49cjl-v.css';
import '../../css/r/rtrbr9btp.css';
import '../../css/v/vz3a6l9pi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="sfq3sibpa"/><path class="jl49cjl-v"/><path class="rtrbr9btp"/><path class="vz3a6l9pi"/></g>`,
		"fallback": "matita:bell-dot",
	});
}

export default Component;
