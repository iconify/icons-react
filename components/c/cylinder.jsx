import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/l/lfr1rf0jq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="apiw5qbyf"/><path class="lfr1rf0jq"/></g>`,
		"fallback": "kineticons:cylinder",
	});
}

export default Component;
