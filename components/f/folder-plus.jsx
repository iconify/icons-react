import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hs2ry4bzd.css';
import '../../css/p/pv165b9hq.css';
import '../../css/y/yrxuhgb1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hs2ry4bzd"/><path class="pv165b9hq"/><path class="yrxuhgb1c"/></g>`,
		"fallback": "kubai-line:folder-plus",
	});
}

export default Component;
