import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfjt88buw.css';
import '../../css/v/v0mhrsupo.css';
import '../../css/o/o0v3cdble.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sfjt88buw"/><path class="v0mhrsupo"/><path class="o0v3cdble"/></g>`,
		"fallback": "fmicon:slider-vertical-2-twotone",
	});
}

export default Component;
