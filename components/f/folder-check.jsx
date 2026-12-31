import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sgz09b85j.css';
import '../../css/p/pv165b9hq.css';
import '../../css/y/yby38ep8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sgz09b85j"/><path class="pv165b9hq"/><path class="yby38ep8t"/></g>`,
		"fallback": "kubai-line:folder-check",
	});
}

export default Component;
