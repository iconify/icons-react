import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wsxm2_o6k.css';
import '../../css/v/v5-pzcb9j.css';
import '../../css/u/u76qn6b7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wsxm2_o6k"/><path class="v5-pzcb9j"/><path class="u76qn6b7e"/></g>`,
		"fallback": "fmicon:aquarius-twotone",
	});
}

export default Component;
