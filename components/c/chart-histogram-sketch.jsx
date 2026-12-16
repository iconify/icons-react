import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/ypnagu4os.css';
import '../../css/h/hdeut2b8f.css';
import '../../css/m/m831j6bxh.css';
import '../../css/y/yf1x8hbvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k ypnagu4os"/><path class="hdeut2b8f wm-a"/><path class="m831j6bxh wm-k"/><path class="wm-a yf1x8hbvp"/></g>`,
		"fallback": "withicons:chart-histogram-sketch",
	});
}

export default Component;
