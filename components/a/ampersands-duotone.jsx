import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eeroap8jh.css';
import '../../css/m/mcckjpb3u.css';
import '../../css/s/s-khgbbey.css';
import '../../css/n/npzcc4rkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eeroap8jh"/><path class="mcckjpb3u"/><path class="s-khgbbey"/><path class="npzcc4rkz"/></g>`,
		"fallback": "kineticons:ampersands-duotone",
	});
}

export default Component;
