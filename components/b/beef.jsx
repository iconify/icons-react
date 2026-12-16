import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sl7irgi9m.css';
import '../../css/x/xh7dkub7z.css';
import '../../css/x/xisp45bgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sl7irgi9m"/><path class="wm-a xh7dkub7z"/><path class="wm-a xisp45bgi"/></g>`,
		"fallback": "withicons:beef",
	});
}

export default Component;
