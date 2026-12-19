import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnd5z9g5a.css';
import '../../css/g/g2mnggbco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tnd5z9g5a"/><path class="g2mnggbco"/></g>`,
		"fallback": "fmicon:text-bold-twotone",
	});
}

export default Component;
