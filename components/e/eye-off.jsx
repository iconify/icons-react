import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7r99rbfe.css';
import '../../css/t/tm7z7-b_p.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k7r99rbfe"/><path class="tm7z7-b_p"/><path class="rsrhfac5n"/></g>`,
		"fallback": "biskit:eye-off",
	});
}

export default Component;
