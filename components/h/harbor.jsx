import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c15actb7e.css';
import '../../css/s/s3m4uebxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c15actb7e"/><line x1="12" x2="12" y1="6" y2="15.5"/><line x1="9" x2="15" y1="8.5" y2="8.5"/><path class="s3m4uebxm"/></g>`,
		"fallback": "nodo:harbor",
	});
}

export default Component;
