import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/f/fgvbcdc8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsrhfac5n"/><path class="fgvbcdc8a"/></g>`,
		"fallback": "biskit:heart-off",
	});
}

export default Component;
