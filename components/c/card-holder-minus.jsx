import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dgkstibmx.css';
import '../../css/h/hex-qkmfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dgkstibmx"/><path class="hex-qkmfl"/></g>`,
		"fallback": "biskit:card-holder-minus",
	});
}

export default Component;
