import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/urbv3hp-q.css';
import '../../css/t/tpl7lkb7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="urbv3hp-q"/><path class="tpl7lkb7f"/></g>`,
		"fallback": "kubai-line:shrink",
	});
}

export default Component;
