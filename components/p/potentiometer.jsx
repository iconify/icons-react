import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cwqw0vb7a.css';
import '../../css/a/a4l-2yvsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cwqw0vb7a"/><line x1="3" x2="6" y1="16" y2="16"/><line x1="18" x2="21" y1="16" y2="16"/><path class="a4l-2yvsl"/></g>`,
		"fallback": "nodo:potentiometer",
	});
}

export default Component;
