import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kk83wvqkz.css';
import '../../css/l/lmhbi-_5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kk83wvqkz"/><path class="lmhbi-_5d"/><line x1="10.5" x2="13.5" y1="18" y2="18"/></g>`,
		"fallback": "nodo:device-emulator",
	});
}

export default Component;
