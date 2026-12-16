import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pi6bc2bcy.css';
import '../../css/q/qajmteq7y.css';
import '../../css/m/mvt8f8l_a.css';
import '../../css/u/uikw4sbaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pi6bc2bcy"/><path class="qajmteq7y wm-a"/><path class="mvt8f8l_a"/><path class="uikw4sbaz wm-a"/></g>`,
		"fallback": "withicons:whistle-duo",
	});
}

export default Component;
