import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a0tfjt6du.css';
import '../../css/r/rqlgjmbrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a0tfjt6du"/><path class="rqlgjmbrv"/></g>`,
		"fallback": "fmicon:security-twotone",
	});
}

export default Component;
