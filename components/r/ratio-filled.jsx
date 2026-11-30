import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r54gc7kbq.css';
import '../../css/u/uwb5upuqq.css';
import '../../css/a/a-nmdml3a.css';
import '../../css/z/z2cu1n7fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r54gc7kbq"/><path class="uwb5upuqq"/><path class="a-nmdml3a"/><path class="z2cu1n7fz"/></g>`,
		"fallback": "kineticons:ratio-filled",
	});
}

export default Component;
