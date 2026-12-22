import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p9ipp4w9u.css';
import '../../css/q/qg45rzbhh.css';
import '../../css/z/zcqyc_w_m.css';

const viewBox = {"width":1024,"height":1024};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="p9ipp4w9u"/><path class="qg45rzbhh"/><path class="zcqyc_w_m"/>`,
		"fallback": "thesvg-color:jaldilo",
	});
}

export default Component;
