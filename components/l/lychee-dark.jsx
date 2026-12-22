import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wz0ex3bhz.css';
import '../../css/c/c6enc_bst.css';
import '../../css/b/bdvho4_ne.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wz0ex3bhz"/><path class="c6enc_bst"/><path class="bdvho4_ne"/>`,
		"fallback": "selfhst:lychee-dark",
	});
}

export default Component;
