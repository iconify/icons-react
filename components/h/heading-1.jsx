import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/h9jkxz72a.css';
import '../../css/n/nz9opja6b.css';
import '../../css/v/v7_ijkbao.css';
import '../../css/h/h9lf3abrr.css';
import '../../css/p/pgmw1eegp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="h9jkxz72a"/><path class="nz9opja6b"/><path class="v7_ijkbao"/><path class="h9lf3abrr"/><path class="pgmw1eegp"/></g>`,
		"fallback": "matita:heading-1",
	});
}

export default Component;
