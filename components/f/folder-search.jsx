import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/autw5jbvn.css';
import '../../css/p/pv165b9hq.css';
import '../../css/d/dk423_bnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="autw5jbvn"/><path class="pv165b9hq"/><path class="dk423_bnt"/></g>`,
		"fallback": "kubai-line:folder-search",
	});
}

export default Component;
