import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/fl5_0d25c.css';
import '../../css/x/x791ljixy.css';
import '../../css/x/x17ka6xqt.css';
import '../../css/z/zd-awp3in.css';
import '../../css/f/f23-nywoq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="fl5_0d25c"/><path class="x791ljixy"/><path class="x17ka6xqt"/><path class="zd-awp3in"/><path class="f23-nywoq"/></g>`,
		"fallback": "kineticons:decimals-arrow-right-duotone",
	});
}

export default Component;
