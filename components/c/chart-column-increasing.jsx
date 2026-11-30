import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/z0b6c2ukf.css';
import '../../css/s/sfcw02sow.css';
import '../../css/e/ezf1a9bqf.css';
import '../../css/v/vf33k6wbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="z0b6c2ukf"/><path class="sfcw02sow"/><path class="ezf1a9bqf"/><path class="vf33k6wbx"/></g>`,
		"fallback": "kubai-line:chart-column-increasing",
	});
}

export default Component;
