import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/s3h_imbel.css';
import '../../css/p/p589_6b4x.css';
import '../../css/v/vcr14wwdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="s3h_imbel"/><path class="p589_6b4x"/><path class="vcr14wwdc"/></g>`,
		"fallback": "fmicon:bluetooth-2-twotone",
	});
}

export default Component;
