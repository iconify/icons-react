import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k1_6c24cg.css';
import '../../css/w/w2stslb4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k1_6c24cg"/><path class="w2stslb4j"/>`,
		"fallback": "pikaicons:file-duo-stroke",
	});
}

export default Component;
