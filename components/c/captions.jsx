import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uv55nz44k.css';
import '../../css/f/f5oea0b4o.css';
import '../../css/e/essp5ebdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uv55nz44k"/><path class="f5oea0b4o"/><path class="essp5ebdd"/></g>`,
		"fallback": "biskit:captions",
	});
}

export default Component;
