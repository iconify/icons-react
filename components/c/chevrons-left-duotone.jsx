import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qqcxlolpp.css';
import '../../css/i/igkxq7b0r.css';
import '../../css/h/hw1rx4bff.css';
import '../../css/r/ronmg7b0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qqcxlolpp"/><path class="igkxq7b0r"/><path class="hw1rx4bff"/><path class="ronmg7b0l"/></g>`,
		"fallback": "kineticons:chevrons-left-duotone",
	});
}

export default Component;
