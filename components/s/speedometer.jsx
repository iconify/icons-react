import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hu333sags.css';
import '../../css/n/n2trfgb3w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hu333sags"/><path class="n2trfgb3w"/></g>`,
		"fallback": "biskit:speedometer",
	});
}

export default Component;
