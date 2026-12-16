import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l484bmbsu.css';
import '../../css/p/pviwckbit.css';
import '../../css/d/dyknlebwh.css';
import '../../css/l/lt5efwb2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l484bmbsu"/><path class="pviwckbit wm-a"/><path class="dyknlebwh wm-a"/><path class="lt5efwb2o wm-a"/></g>`,
		"fallback": "withicons:folder-sync",
	});
}

export default Component;
