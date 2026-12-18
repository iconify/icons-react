import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xvwsh8o-z.css';
import '../../css/c/cs_16xbnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xvwsh8o-z"/><path class="cs_16xbnb"/></g>`,
		"fallback": "biskit:wireless-charge",
	});
}

export default Component;
