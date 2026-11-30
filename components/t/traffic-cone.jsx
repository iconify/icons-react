import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/v/v0s5pqb3x.css';
import '../../css/n/n8-r_ojsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="asiyx6b6t"/><path class="v0s5pqb3x"/><path class="n8-r_ojsq"/></g>`,
		"fallback": "kubai-line:traffic-cone",
	});
}

export default Component;
