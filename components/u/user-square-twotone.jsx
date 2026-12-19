import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgdxl5dfj.css';
import '../../css/o/o644yu6mk.css';
import '../../css/m/mn4vhub1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgdxl5dfj"/><path class="o644yu6mk"/><path class="mn4vhub1h"/></g>`,
		"fallback": "fmicon:user-square-twotone",
	});
}

export default Component;
