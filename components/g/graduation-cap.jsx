import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f10_rq6_q.css';
import '../../css/l/lafs3jbfc.css';
import '../../css/q/qt0v2vl9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f10_rq6_q"/><path class="lafs3jbfc"/><path class="qt0v2vl9m"/></g>`,
		"fallback": "kubai-line:graduation-cap",
	});
}

export default Component;
