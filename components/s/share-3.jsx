import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k79f9qbam.css';
import '../../css/m/m-l3cybud.css';
import '../../css/l/la7t_vbki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k79f9qbam"/><path class="m-l3cybud"/><path class="la7t_vbki"/></g>`,
		"fallback": "biskit:share-3",
	});
}

export default Component;
