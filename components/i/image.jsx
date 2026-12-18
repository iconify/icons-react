import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kvrfq7lir.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/m/m4erqkbtd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kvrfq7lir"/><path class="i2z-kkbdz"/><path class="m4erqkbtd"/></g>`,
		"fallback": "biskit:image",
	});
}

export default Component;
