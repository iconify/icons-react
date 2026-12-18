import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v0kngxu5a.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/e/ecpe1bcwc.css';
import '../../css/g/gg6p47cov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v0kngxu5a"/><path class="i2z-kkbdz"/><path class="ecpe1bcwc"/><path class="gg6p47cov"/></g>`,
		"fallback": "biskit:image-remove",
	});
}

export default Component;
