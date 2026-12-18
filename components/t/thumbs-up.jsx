import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xy0wkskjo.css';
import '../../css/n/nxmta2bnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xy0wkskjo"/><path class="nxmta2bnp"/></g>`,
		"fallback": "biskit:thumbs-up",
	});
}

export default Component;
