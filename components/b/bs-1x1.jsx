import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eifdkdbfq.css';
import '../../css/l/l-8sc6bnw.css';
import '../../css/q/qwx24wbfb.css';
import '../../css/w/wt2pvef7p.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eifdkdbfq"/><path class="l-8sc6bnw"/><path class="qwx24wbfb"/><path class="wt2pvef7p"/>`,
		"fallback": "flag:bs-1x1",
	});
}

export default Component;
