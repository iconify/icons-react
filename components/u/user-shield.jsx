import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pxrysn_4v.css';
import '../../css/b/b2j379b-i.css';
import '../../css/v/vm0ux6-2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pxrysn_4v"/><path class="b2j379b-i"/><path class="vm0ux6-2q"/></g>`,
		"fallback": "kubai-line:user-shield",
	});
}

export default Component;
