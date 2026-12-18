import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/podv6rudb.css';
import '../../css/s/srrh1bumu.css';
import '../../css/k/k-na7ntdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="podv6rudb"/><path class="srrh1bumu"/><line x1="3" x2="21" y1="19.5" y2="19.5"/><circle class="k-na7ntdr"/></g>`,
		"fallback": "nodo:hills",
	});
}

export default Component;
