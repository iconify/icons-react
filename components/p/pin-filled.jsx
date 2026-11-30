import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qephp7b-p.css';
import '../../css/e/evkfo2bbu.css';
import '../../css/c/c438ceftc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qephp7b-p"/><path class="evkfo2bbu"/><path class="c438ceftc"/></g>`,
		"fallback": "kineticons:pin-filled",
	});
}

export default Component;
