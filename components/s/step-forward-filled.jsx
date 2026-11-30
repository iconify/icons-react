import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jgff3nlzg.css';
import '../../css/r/r-btnzl1s.css';
import '../../css/a/a4oza3fug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jgff3nlzg"/><path class="r-btnzl1s"/><path class="a4oza3fug"/></g>`,
		"fallback": "kineticons:step-forward-filled",
	});
}

export default Component;
