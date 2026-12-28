import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/j/j0pt5_-5a.css';
import '../../css/h/hc8_qwb3k.css';
import '../../css/q/qtitroiku.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="j0pt5_-5a"/><path class="hc8_qwb3k"/><path class="qtitroiku"/>`,
		"fallback": "flag:mh-1x1",
	});
}

export default Component;
