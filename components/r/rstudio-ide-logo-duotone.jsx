import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ivdt7k-xm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ivdt7k-xm"/><path class="ivdt7k-xm"/></g>`,
		"fallback": "kineticons:rstudio-ide-logo-duotone",
	});
}

export default Component;
