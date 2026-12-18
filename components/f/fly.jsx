import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n3vplac1k.css';
import '../../css/l/ldwz_fb8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="n3vplac1k"/><path class="ldwz_fb8w"/><line x1="9.5" x2="14.5" y1="14.75" y2="14.75"/></g>`,
		"fallback": "nodo:fly",
	});
}

export default Component;
