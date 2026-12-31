import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b3d6zsbap.css';
import '../../css/p/pv165b9hq.css';
import '../../css/z/zrps3_b_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b3d6zsbap"/><path class="pv165b9hq"/><path class="zrps3_b_e"/></g>`,
		"fallback": "kubai-line:folder-lock",
	});
}

export default Component;
