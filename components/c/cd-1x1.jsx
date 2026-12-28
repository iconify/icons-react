import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f55td252r.css';
import '../../css/j/j139lb1ww.css';
import '../../css/z/zjvfijbgu.css';
import '../../css/w/wuxe7hdbh.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f55td252r"/><path class="j139lb1ww"/><path class="zjvfijbgu"/><path class="wuxe7hdbh"/>`,
		"fallback": "flag:cd-1x1",
	});
}

export default Component;
