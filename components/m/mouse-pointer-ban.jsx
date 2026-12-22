import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/aidi3v1hu.css';
import '../../css/m/me7tiubnu.css';
import '../../css/o/oh73o5emu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="aidi3v1hu"/><path class="me7tiubnu"/><path class="oh73o5emu"/></g>`,
		"fallback": "matita:mouse-pointer-ban",
	});
}

export default Component;
