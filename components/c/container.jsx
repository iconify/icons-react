import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/smo9e9dvr.css';
import '../../css/l/layzcbckr.css';
import '../../css/b/bgac1f98b.css';
import '../../css/g/gkuuhq0bg.css';
import '../../css/g/g5y7vzq2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="smo9e9dvr"/><path class="layzcbckr"/><path class="bgac1f98b"/><path class="gkuuhq0bg"/><path class="g5y7vzq2b"/></g>`,
		"fallback": "matita:container",
	});
}

export default Component;
