import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fges9cbin.css';
import '../../css/g/gl87gipcv.css';
import '../../css/b/b56j_o1ws.css';
import '../../css/v/vc_-0cbii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fges9cbin"/><path class="gl87gipcv"/><path class="b56j_o1ws"/><path class="vc_-0cbii"/></g>`,
		"fallback": "fmicon:plant-outline",
	});
}

export default Component;
