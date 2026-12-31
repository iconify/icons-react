import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cn7qntbzd.css';
import '../../css/p/pv165b9hq.css';
import '../../css/w/wnesfabzu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cn7qntbzd"/><path class="pv165b9hq"/><path class="wnesfabzu"/></g>`,
		"fallback": "kubai-line:folder-down",
	});
}

export default Component;
