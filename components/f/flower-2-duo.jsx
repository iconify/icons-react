import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eyu2kacuw.css';
import '../../css/k/k9ei8ccmy.css';
import '../../css/z/zxmiv_o7q.css';
import '../../css/j/jce7csj1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eyu2kacuw"/><path class="k9ei8ccmy wm-a"/><path class="zxmiv_o7q"/><path class="jce7csj1s wm-a"/></g>`,
		"fallback": "withicons:flower-2-duo",
	});
}

export default Component;
