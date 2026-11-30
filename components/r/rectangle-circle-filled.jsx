import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x9p8gyaxs.css';
import '../../css/s/s2xh7utdb.css';
import '../../css/k/k168mnlun.css';
import '../../css/e/em7m-f5ww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x9p8gyaxs"/><path class="s2xh7utdb"/><path class="k168mnlun"/><path class="em7m-f5ww"/></g>`,
		"fallback": "kineticons:rectangle-circle-filled",
	});
}

export default Component;
