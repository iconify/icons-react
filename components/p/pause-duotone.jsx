import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/ylxlzfbbt.css';
import '../../css/g/gcjuodbvw.css';
import '../../css/t/tnlk3j-zj.css';
import '../../css/i/ir9_k94ge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ylxlzfbbt"/><path class="gcjuodbvw"/></g><path class="tnlk3j-zj"/><path class="ir9_k94ge"/></g>`,
		"fallback": "fmicon:pause-duotone",
	});
}

export default Component;
