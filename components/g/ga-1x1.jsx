import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/y276g9hgw.css';
import '../../css/p/pm6wvodpg.css';
import '../../css/s/skb2sbbct.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="y276g9hgw"/><path class="pm6wvodpg"/><path class="skb2sbbct"/></g>`,
		"fallback": "flag:ga-1x1",
	});
}

export default Component;
