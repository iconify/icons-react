import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y0orlzbqt.css';
import '../../css/p/ppext-bin.css';
import '../../css/z/zc1xx2vkb.css';
import '../../css/i/ihir_ibap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y0orlzbqt"/><path class="ppext-bin"/><path class="wm-s zc1xx2vkb"/><path class="ihir_ibap wm-s"/></g>`,
		"fallback": "withicons:roller-coaster-duo",
	});
}

export default Component;
