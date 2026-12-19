import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bepcpjbpd.css';
import '../../css/l/li0fbod9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bepcpjbpd"/><path class="li0fbod9v"/></g>`,
		"fallback": "fmicon:arrow-square-right-broken",
	});
}

export default Component;
