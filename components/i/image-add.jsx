import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v0kngxu5a.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/s/sgfw_s7za.css';
import '../../css/r/r0u7un0we.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v0kngxu5a"/><path class="i2z-kkbdz"/><path class="sgfw_s7za"/><path class="r0u7un0we"/></g>`,
		"fallback": "biskit:image-add",
	});
}

export default Component;
