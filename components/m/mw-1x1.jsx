import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/ma8j-bczz.css';
import '../../css/r/rg4p3cqut.css';
import '../../css/h/hpa6ikg6a.css';
import '../../css/t/t40f77brf.css';
import '../../css/t/t13i_di3z.css';
import '../../css/w/wrc5fi7gq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ma8j-bczz"/><circle class="rg4p3cqut"/><path class="hpa6ikg6a"/><path class="t40f77brf"/><path class="t13i_di3z"/><path class="wrc5fi7gq"/>`,
		"fallback": "flag:mw-1x1",
	});
}

export default Component;
