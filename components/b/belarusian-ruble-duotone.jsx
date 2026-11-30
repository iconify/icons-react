import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tmj0qns2f.css';
import '../../css/m/mcwtveu5e.css';
import '../../css/y/ywdbs_ety.css';
import '../../css/y/y7aztwbpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tmj0qns2f"/><path class="mcwtveu5e"/><path class="ywdbs_ety"/><path class="y7aztwbpt"/></g>`,
		"fallback": "kineticons:belarusian-ruble-duotone",
	});
}

export default Component;
