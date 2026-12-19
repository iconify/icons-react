import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sf4t1nbks.css';
import '../../css/f/fm9ptbbxi.css';
import '../../css/x/xyxwm6bdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sf4t1nbks"/><path class="fm9ptbbxi"/><path class="xyxwm6bdx"/></g>`,
		"fallback": "fmicon:user-octagon",
	});
}

export default Component;
