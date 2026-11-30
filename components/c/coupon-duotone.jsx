import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k4ukyubjp.css';
import '../../css/v/v11ewjbes.css';
import '../../css/s/skzpazofm.css';
import '../../css/j/jvagqbjyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k4ukyubjp"/><path class="k4ukyubjp"/><path class="v11ewjbes"/><path class="skzpazofm"/><path class="jvagqbjyq"/></g>`,
		"fallback": "kineticons:coupon-duotone",
	});
}

export default Component;
