import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/x/xqvaaab5h.css';
import '../../css/v/vpd7kpb9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrfkiabvu"/><rect class="xqvaaab5h"/><path class="vpd7kpb9n"/></g>`,
		"fallback": "nodo:folder-mail",
	});
}

export default Component;
