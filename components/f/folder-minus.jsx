import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j8a65ywxc.css';
import '../../css/p/pv165b9hq.css';
import '../../css/q/qt0suzb1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j8a65ywxc"/><path class="pv165b9hq"/><path class="qt0suzb1d"/></g>`,
		"fallback": "kubai-line:folder-minus",
	});
}

export default Component;
