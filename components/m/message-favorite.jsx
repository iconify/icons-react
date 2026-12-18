import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1mjunbsu.css';
import '../../css/k/k9rhbibuo.css';
import '../../css/h/h01tyzbfu.css';
import '../../css/i/i4nvenbuy.css';
import '../../css/g/gu4011bpr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGhoMLceNn" class="n1mjunbsu"><path class="k9rhbibuo"/></mask><g class="h01tyzbfu"><path mask="url(#SVGhoMLceNn)" class="i4nvenbuy"/><path class="gu4011bpr"/></g>`,
		"fallback": "biskit:message-favorite",
	});
}

export default Component;
