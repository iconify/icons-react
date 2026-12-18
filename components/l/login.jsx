import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zd121zbxv.css';
import '../../css/z/zi7jbyu4f.css';
import '../../css/j/jo7at5bmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zd121zbxv"/><path class="zi7jbyu4f"/><path class="jo7at5bmp"/></g>`,
		"fallback": "biskit:login",
	});
}

export default Component;
