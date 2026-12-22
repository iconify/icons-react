import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tvqx97mdl.css';
import '../../css/r/rq4izbc9z.css';
import '../../css/g/gtobtcbrj.css';
import '../../css/j/jpdq7ob0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tvqx97mdl"/><path class="rq4izbc9z"/><path class="gtobtcbrj"/><path class="jpdq7ob0y"/></g>`,
		"fallback": "kubai-line:orbit",
	});
}

export default Component;
