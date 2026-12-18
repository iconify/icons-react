import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g0ckn1bkw.css';
import '../../css/b/bd5wvw-rb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g0ckn1bkw"/><path class="bd5wvw-rb"/></g>`,
		"fallback": "biskit:mobile-vibration",
	});
}

export default Component;
