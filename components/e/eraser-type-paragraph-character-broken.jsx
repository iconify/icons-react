import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/a/adbaqub4r.css';
import '../../css/s/s5f855gah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uwx98z57t"/><path class="adbaqub4r"/><path class="s5f855gah"/></g>`,
		"fallback": "fmicon:eraser-type-paragraph-character-broken",
	});
}

export default Component;
