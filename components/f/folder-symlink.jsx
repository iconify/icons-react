import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/ps7ctfa8o.css';
import '../../css/p/pv165b9hq.css';
import '../../css/c/cuw9265cp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ps7ctfa8o"/><path class="pv165b9hq"/><path class="cuw9265cp"/></g>`,
		"fallback": "kubai-line:folder-symlink",
	});
}

export default Component;
