import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y1795bu2b.css';
import '../../css/h/hi-oiwbfz.css';
import '../../css/v/v2r53mphb.css';
import '../../css/s/smdzorb1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y1795bu2b"/><path class="hi-oiwbfz"/><path class="v2r53mphb wm-a"/><path class="smdzorb1z wm-a"/></g>`,
		"fallback": "withicons:mithai-box-duo",
	});
}

export default Component;
