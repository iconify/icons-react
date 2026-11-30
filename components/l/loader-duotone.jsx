import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tlq81xbne.css';
import '../../css/x/xz--fyxws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tlq81xbne"/><path class="xz--fyxws"/></g>`,
		"fallback": "kineticons:loader-duotone",
	});
}

export default Component;
