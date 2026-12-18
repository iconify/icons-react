import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sngrn_w6f.css';
import '../../css/s/szvn2jd1u.css';
import '../../css/n/n97d7xeyd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sngrn_w6f"/><path class="szvn2jd1u"/><path class="n97d7xeyd"/></g>`,
		"fallback": "biskit:call-outgoing",
	});
}

export default Component;
