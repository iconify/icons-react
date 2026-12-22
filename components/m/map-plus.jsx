import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/q8maxabas.css';
import '../../css/b/bk3nycbkz.css';
import '../../css/x/xsad2ybuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="q8maxabas"/><path class="bk3nycbkz"/><path class="xsad2ybuk"/></g>`,
		"fallback": "matita:map-plus",
	});
}

export default Component;
