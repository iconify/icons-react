import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dvu-0qb3k.css';
import '../../css/n/n_74mej0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dvu-0qb3k"/><path class="n_74mej0f"/></g>`,
		"fallback": "kubai-line:fan",
	});
}

export default Component;
