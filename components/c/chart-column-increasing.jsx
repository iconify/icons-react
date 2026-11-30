import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zqasetbig.css';
import '../../css/w/wpx12t7gl.css';
import '../../css/v/vajax-0mf.css';
import '../../css/i/isegtkbbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zqasetbig"/><path class="wpx12t7gl"/><path class="vajax-0mf"/><path class="isegtkbbj"/></g>`,
		"fallback": "kineticons:chart-column-increasing",
	});
}

export default Component;
