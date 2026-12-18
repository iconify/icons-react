import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d6vkfjbwg.css';
import '../../css/h/h30g5-bvb.css';
import '../../css/s/saee3heis.css';
import '../../css/i/izlowrb2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d6vkfjbwg"/><path class="h30g5-bvb"/><path class="saee3heis"/><path class="izlowrb2j"/></g>`,
		"fallback": "kubai-line:thermometer-snowflake",
	});
}

export default Component;
