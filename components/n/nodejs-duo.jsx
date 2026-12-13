import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bec2habfs.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ocxr2abfp.css';
import '../../css/g/gj14tq4vp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bec2habfs secondary"/><g class="dt0cm9dhy primary"><path class="ocxr2abfp"/><path class="gj14tq4vp"/></g>`,
		"fallback": "iconaut:nodejs-duo",
	});
}

export default Component;
