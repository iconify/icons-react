import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xt2oaobeg.css';
import '../../css/m/mh_4_7b9w.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xt2oaobeg"/><path class="mh_4_7b9w"/>`,
		"fallback": "selfhst:oh-my-cpa",
	});
}

export default Component;
