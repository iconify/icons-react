import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zmp_dccch.css';
import '../../css/s/sya2z09zf.css';
import '../../css/p/prw1dnynf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k zmp_dccch"/><ellipse class="sya2z09zf wm-a"/><path class="prw1dnynf wm-a"/></g>`,
		"fallback": "withicons:hockey",
	});
}

export default Component;
