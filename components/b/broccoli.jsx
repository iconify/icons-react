import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v8xli5b-s.css';
import '../../css/z/zl3pfjbxr.css';
import '../../css/a/a6lkoxiuk.css';
import '../../css/f/fmk9fwvwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v8xli5b-s"/><path class="zl3pfjbxr"/><path class="a6lkoxiuk"/><path class="fmk9fwvwr"/></g>`,
		"fallback": "kineticons:broccoli",
	});
}

export default Component;
