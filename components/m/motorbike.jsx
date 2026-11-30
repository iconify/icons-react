import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ykodqt39m.css';
import '../../css/x/x0fr7mojt.css';
import '../../css/i/ijbqc6bps.css';
import '../../css/r/rz_fjsbrj.css';
import '../../css/a/akpa90bnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ykodqt39m"/><path class="x0fr7mojt"/><path class="ijbqc6bps"/><path class="rz_fjsbrj"/><path class="akpa90bnu"/></g>`,
		"fallback": "kineticons:motorbike",
	});
}

export default Component;
