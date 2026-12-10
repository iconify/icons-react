import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/axgwfbbjo.css';
import '../../css/w/wq2mhsm5y.css';
import '../../css/x/x_kng6byq.css';
import '../../css/z/z652b4icb.css';
import '../../css/d/d2w_o899c.css';
import '../../css/c/cpwlz4c2j.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="axgwfbbjo"/><path class="wq2mhsm5y"/><path class="x_kng6byq"/><path class="z652b4icb"/><path class="d2w_o899c"/><path class="cpwlz4c2j"/>`,
		"fallback": "selfhst:clearml",
	});
}

export default Component;
