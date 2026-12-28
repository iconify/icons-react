import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nnudntw3q.css';
import '../../css/v/vtud23bng.css';
import '../../css/n/n8hhmqbgc.css';
import '../../css/l/l0z2fl8kq.css';
import '../../css/a/aqie9v9to.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nnudntw3q"/><path class="vtud23bng"/><path class="n8hhmqbgc"/><path class="l0z2fl8kq"/><path class="aqie9v9to"/></g>`,
		"fallback": "kubai-line:fullscreen",
	});
}

export default Component;
