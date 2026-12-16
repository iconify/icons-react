import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nggz07nus.css';
import '../../css/f/fksjsbxlm.css';
import '../../css/d/dhvzdt4rw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="nggz07nus"/><path class="fksjsbxlm"/><path class="dhvzdt4rw"/></g>`,
		"fallback": "withicons-bauhaus:cassette-tape",
	});
}

export default Component;
