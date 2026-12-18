import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skd4orbvd.css';
import '../../css/k/ko91n5eeh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="skd4orbvd"/><line x1="2.75" x2="21.25" y1="19.5" y2="19.5"/><line x1="18.5" x2="18.5" y1="15.5" y2="4"/><path class="ko91n5eeh"/></g>`,
		"fallback": "nodo:moonrise",
	});
}

export default Component;
